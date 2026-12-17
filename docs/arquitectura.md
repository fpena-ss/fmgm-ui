# Arquitectura del Sistema

## Diagrama general

```mermaid
graph TD
    Browser["Navegador (usuario)"]
    UI["fmgm-ui\nReact SPA\nlocalhost:5173"]
    API["REST API\nlocalhost:1337/api"]
    Admin["Strapi Admin\nlocalhost:1337/admin"]
    Strapi["fmgm-server\nStrapi 5"]
    DB["Base de datos\nSQLite (dev) / PostgreSQL (prod)"]
    Media["Archivos/Medios\n/uploads"]

    Browser -->|"navega (SPA)"| UI
    UI -->|"fetch JSON\n/api/..."| API
    API --> Strapi
    Strapi --> DB
    Strapi --> Media
    Admin -->|"gestiona contenido"| Strapi
    UI -->|"carga medios\nVITE_API_URL/uploads/..."| Media
```

---

## Separación de responsabilidades

| Capa | Tecnología | Responsabilidad |
|------|------------|-----------------|
| **CMS / API** | Strapi 5 | Gestión de contenido, API REST automática, autenticación, medios |
| **Frontend** | React 19 + Vite 8 | Renderizado de UI, routing client-side, consumo de la API |
| **Base de datos** | SQLite / PostgreSQL | Persistencia de contenido gestionado por Strapi |
| **Medios** | Strapi Upload | Almacenamiento de imágenes, videos y documentos |

---

## Flujo de datos

```mermaid
flowchart LR
    subgraph frontend [fmgm-ui]
        Component["Componente React\n(p.ej. Home.tsx)"]
        Hook["Query Hook\n(useHomeQuery)"]
        Service["Servicio\n(home.service.ts)"]
        FetchJson["fetchJson helper\n+ buildApiUrl"]
    end
    subgraph backend [fmgm-server]
        REST["REST API\n/api/inicio"]
        StrapiCore["Strapi Core\n(populate, filtros)"]
    end

    Component -->|"useHomeQuery()"| Hook
    Hook -->|"queryFn: getHome"| Service
    Service -->|"fetchJson(url)"| FetchJson
    FetchJson -->|"GET /api/inicio?populate=..."| REST
    REST --> StrapiCore
    StrapiCore -->|"JSON response"| FetchJson
    FetchJson -->|"throw si !res.ok"| Hook
    Hook -->|"{ data, isLoading, error }"| Component
```

### Capas del frontend

1. **Componente React** — renderiza la UI, consume un hook de query.
2. **Query Hook** (`src/api/queries/*.query.ts`) — usa `useQuery` de TanStack Query; gestiona caché, loading y error.
3. **Servicio** (`src/api/services/*.service.ts`) — construye la URL con `qs` y delega a `fetchJson`.
4. **`fetchJson`** (`src/api/helpers/fetchJson.ts`) — hace `fetch`, verifica `response.ok` y lanza error en caso de 4xx/5xx.
5. **`buildApiUrl`** (`src/api/helpers/preview.ts`) — prepende `VITE_API_URL` y añade `status=draft` si se está en modo preview.

---

## Populate y Dynamic Zones

Strapi requiere que se especifiquen explícitamente las relaciones a poblar. Para el campo `Body` (Dynamic Zone), se usa el helper centralizado `bodyPopulate`:

```ts
// src/api/helpers/bodyPopulate.ts
export const bodyPopulate = {
    on: {
        'sections.section': {
            populate: { images: { fields: ['url', 'alternativeText', 'mime', 'ext'] }, links: '*' },
        },
        'sections.galeria-documentos': {
            populate: { documentos: { populate: { archivo: { fields: ['url', 'name', 'ext'] } } } },
        },
        // ...un entry por cada tipo de componente
    },
};
```

Este objeto se pasa como valor de `populate.Body` en todos los servicios que necesitan el campo `Body`.

---

## Modo Preview

Strapi 5 soporta borradores (`draftAndPublish`). El frontend puede activar el modo preview pasando `?preview=true&status=draft` en la URL. El helper `buildApiUrl` detecta estos parámetros y añade `&status=draft` a las llamadas a la API.

El estado de preview está disponible en todos los componentes a través del hook `usePreview()` (proveído por `PreviewProvider`).

---

## Variables de entorno

### `fmgm-ui/.env`

| Variable | Ejemplo | Descripción |
|----------|---------|-------------|
| `VITE_API_URL` | `http://localhost:1337` | URL base del servidor Strapi. Sin barra final. |

### `fmgm-server/.env`

| Variable | Descripción |
|----------|-------------|
| `HOST` | IP de escucha del servidor (defecto: `0.0.0.0`) |
| `PORT` | Puerto del servidor Strapi (defecto: `1337`) |
| `APP_KEYS` | Claves de sesión separadas por coma (generar aleatoriamente) |
| `API_TOKEN_SALT` | Salt para tokens de API |
| `ADMIN_JWT_SECRET` | Secret para JWT del admin |
| `TRANSFER_TOKEN_SALT` | Salt para tokens de transferencia |
| `JWT_SECRET` | Secret para JWT de usuarios |
| `ENCRYPTION_KEY` | Clave de cifrado de campos sensibles |
| `DATABASE_CLIENT` | `sqlite` (dev) o `postgres` (prod) |
| `DATABASE_*` | Host, puerto, nombre, usuario y contraseña de la DB en postgres |

---

## Caché de datos

TanStack Query gestiona el caché del lado del cliente:

- **`staleTime: 5 minutos`** — configurado globalmente en `src/libs/queryClient.ts`. Los datos del CMS no se re-fetean mientras no pasen 5 minutos desde la última consulta.
- **`refetchOnWindowFocus: false`** — no se re-fetea al volver al foco de la ventana, evitando llamadas innecesarias para datos que cambian poco.

---

## Decisiones técnicas destacadas

| Decisión | Alternativa considerada | Motivo |
|----------|------------------------|--------|
| TanStack Router (file-based) | React Router v6 | Type-safety end-to-end, code splitting automático |
| TanStack Query | SWR / fetch directo | Caché, devtools, manejo de estados loading/error |
| Tailwind CSS v4 | CSS Modules | Velocidad de desarrollo, sin cambio de contexto |
| Strapi 5 | Contentful / Sanity | Self-hosted, open source, sin coste por contenido |
| SQLite en dev | PostgreSQL en dev | Cero configuración local; misma API en producción con postgres |
| `bodyPopulate` centralizado | populate inline en cada servicio | Un solo lugar para actualizar cuando se agrega un componente |
