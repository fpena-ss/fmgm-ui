# Contexto técnico — FMGM

Briefing del sistema completo. Sirve para retomar el proyecto o dárselo a alguien (o a un agente) que vaya a modificar código.

El workspace es una carpeta con dos repositorios git independientes:

| Repo | Rol | Dev |
|------|-----|-----|
| `fmgm-server` | CMS headless Strapi 5.67.0 | `http://localhost:1337` (admin en `/admin`) |
| `fmgm-ui` | SPA React 19 | `http://localhost:5173` |

Strapi es la fuente de verdad del contenido. React no tiene base de datos propia: pide JSON a la REST API y renderiza.

---

## Stack

**Backend.** Node ≥ 22.19 (fijado con `.node-version` y `engines`), Strapi 5.67.0, TypeScript, SQLite (`better-sqlite3`) en desarrollo y PostgreSQL (`pg`) en producción. Plugin local `src/plugins/color-picker` (`react-colorful`) para el tema. Usuarios y permisos con `@strapi/plugin-users-permissions`. Gestor de paquetes: **npm** (`package-lock.json`).

**Frontend.** Node ≥ 22.12, React 19.3, TypeScript ~5.9, Vite 8 con `@vitejs/plugin-react` 6, TanStack Router 1.171 (file-based, code splitting), TanStack Query 5.108, Tailwind CSS 4.3, ESLint 10, pnpm, `@strapi/blocks-react-renderer` para rich text, Leaflet / react-leaflet para mapas, Heroicons, `qs` para query strings de Strapi.

---

## Cómo se conectan

Variable única del frontend: `VITE_API_URL` (sin barra final), por ejemplo `http://localhost:1337`.

Cadena de datos:

```
componente → hook useQuery (src/api/queries) → servicio (src/api/services)
  → fetchJson(buildApiUrl(...)) → GET {VITE_API_URL}/api/...
```

- `fetchJson` (`src/api/helpers/fetchJson.ts`) lanza si `!res.ok`. Sin eso, un 401/404/500 de Strapi llegaría como JSON y TanStack Query lo trataría como éxito.
- `buildApiUrl` (`src/api/helpers/preview.ts`) arma la URL y, si la página lleva `?preview=true&status=draft`, añade `status=draft`.
- `bodyPopulate` (`src/api/helpers/bodyPopulate.ts`) es el populate compartido del campo `Body`. Cualquier componente nuevo de la zona dinámica tiene que entrar aquí, o Strapi no devuelve sus relaciones.
- Query client (`src/libs/queryClient.ts`): `staleTime` 5 minutos, `refetchOnWindowFocus: false`.
- Medios: las URLs de Strapi son relativas (`/uploads/...`). Siempre prefijar `VITE_API_URL`. Imagen o video se decide con `mime` (`video/` → `<video controls playsInline>`, si no `<img loading="lazy">`) en `MediaRenderer`.

El rol **Public** de Strapi no expone nada hasta que se habilite `find` / `findOne` por content type. Contenido sin **Publish** tampoco sale en la API pública.

Providers, de afuera hacia adentro (`ProvidersLayer`): `QueryClientProvider` → `PreviewProvider` → `ThemeProvider`. `ThemeProvider` lee el single type `theme` y aplica colores como variables CSS. `TanStackRouterDevtools` solo se monta con `import.meta.env.DEV`.

Alias de Vite y `tsconfig`: `@`, `@api`, `@features`, `@shared`, `@interfaces`, `@providers`, `@libs`.

---

## Modelo de contenido

### Single types

| API | Uso |
|-----|-----|
| `GET /api/inicio` | Home. Solo `Body`. |
| `GET /api/tienda` | Título, descripción (blocks), WhatsApp, `vista` (`grid` \| `compacto` \| `lista`), `Body`. |
| `GET /api/about-us` | Nosotros + `Body`. |
| `GET /api/contact-us` | Contacto (imagen, `forms.contact-info`) + `Body`. |
| `GET /api/footer` | Pie: legal, redes, iconos, documentos. |
| `GET /api/header-menu` | Logo + `links` (`menu.link`, con `subItems`). |
| `GET /api/theme` | Colores. Si falla, el servicio devuelve `{ data: null }` y no tumba la app. |

### Collection types

| API | Uso |
|-----|-----|
| `GET /api/lineas` | Líneas estratégicas. `slug`, `descripcion` (blocks), imagen, `orden`, relación 1:N a proyectos, `Body`. |
| `GET /api/proyectos` | Proyectos de una línea. Filtrar `filters[linea][slug][$eq]`. |
| `GET /api/productos` | Catálogo. |
| `GET /api/paginas` | Páginas genéricas. Filtrar `filters[slug][$eq]`. URL pública `/p/:slug`. |

### Productos

| Campo | Efecto |
|-------|--------|
| `disponible: false` | No se pide a la API (`filters.disponible.$ne = false`). No aparece. |
| `hayStock: false` | Sí aparece, con badge “Sin stock” y compra deshabilitada. |
| `destacado: true` | Se lista antes que el resto. |
| `imagenes` | Imágenes y videos (`mime` + `ext` en el populate). |
| `precio` | Decimal, mostrado en COP. |

La compra no es un checkout: abre WhatsApp (`whatsappNumero` y `whatsappMensaje` de `tienda`).

### Menú (`menu.link`)

`navType`:

| Valor | Comportamiento en `Header.tsx` |
|-------|--------------------------------|
| `internal` | `<a>` + `navigate` de TanStack (no usar `Link` relativo: concatenaba la URL). |
| `anchor` | `url` tipo `#anchorId`. En `/` hace scroll; en otra ruta va a `/` y luego hace scroll. |
| `external` | Nueva pestaña. |
| `dropdown` | `subItems` (`menu.dropdown-item`). Reemplazó al antiguo `lineas-dropdown`. |

El ítem activo se compara con `useRouterState().location.pathname`. Al cambiar de pathname, `ScrollToTop` en `__root.tsx` sube el scroll al instante. Los anchors no cambian el pathname.

---

## Frontend: rutas y carpetas

Rutas (archivo en `src/routes/` = URL):

| Ruta | Pantalla |
|------|----------|
| `/` | Home: `Body` de `inicio` vía `DynamicZone`. |
| `/about-us` | Nosotros: banner + `sections.contenido-indexado` (campo `secciones` propio de la página) + `Body`. |
| `/contact` | Contacto. |
| `/tienda` | Catálogo + `Body`. La vista inicial sale de `config.vista` (por defecto `grid`); lo que elija la persona en el selector prevalece. |
| `/lineas/$slug` | Línea, descripción, proyectos, `Body`. |
| `/p/$slug` | Página genérica: solo `Body`. |

`src/features/<dominio>/components` es la vista de esa página. Los features no se importan entre sí. Lo compartido vive en `src/shared`.

`DynamicZone` hace `switch` de `component.__component` y monta el bloque. Clases de grilla de productos: `vistaProductosClasses` en `src/interfaces/home.ts` (no duplicar el objeto). Icono de WhatsApp: `src/shared/components/icons/WhatsAppIcon.tsx`.

---

## Zona dinámica (`Body`)

La usan `inicio`, `about-us`, `contact-us`, `tienda`, `linea` y `pagina`. Mismos componentes en todas:

| `__component` | Qué renderiza |
|----------------|---------------|
| `sections.section` | Título, blocks, imágenes/videos, posición, links. |
| `sections.silder-section` | Slider de tarjetas. El nombre del schema es `silder` (sin la i). No renombrar. |
| `sections.media-slider` | Un medio con texto y link. |
| `sections.text-slider-section` | Slider solo texto. |
| `sections.lista-productos` | Catálogo embebido. `vista` es el default; el usuario puede cambiarla en la UI. |
| `sections.contenido-indexado` | Texto largo con índice lateral (o arriba) que sigue el scroll; cada sección tiene título, texto, imágenes y videos. Es el bloque de “Quiénes somos”. |
| `sections.galeria-documentos` | PDFs (`sections.documento`). |
| `sections.formulario-embebido` | iframe (Google/Microsoft Forms). `url`, `altura`. |
| `sections.mapa` | Si hay `urlEmbebida`, iframe. Si hay lat/lng, Leaflet. Si no, mensaje de configuración. |

Todos aceptan `anchorId`. El nodo raíz lleva `id` y `scroll-mt-20` para no quedar bajo el header fijo.

Mapa: Tailwind preflight rompe los tiles; el arreglo está en `src/index.css` (`.leaflet-tile`). El contenedor usa `isolate` para que el z-index de Leaflet no tape el header. `MapResizer` llama `invalidateSize` al montar.

Para un bloque nuevo, en este orden:

1. Schema JSON en `fmgm-server/src/components/sections/`.
2. Añadirlo al array `components` del `Body` de cada content type que deba usarlo.
3. Interface + unión `BodyComponent` en `fmgm-ui/src/interfaces/home.ts`.
4. Componente React y `case` en `DynamicZone.tsx`.
5. Entrada en `bodyPopulate.ts` (populate anidado si hay media o componentes hijos; `mime` y `ext` si el medio puede ser video).

---

## Convenciones que importan al tocar código

- Servicios nuevos pasan por `fetchJson` + `buildApiUrl`. Queries: `queryFn: getX`, sin `async () => await getX()`.
- `<img>` estáticas con `loading="lazy"`. Botones de solo icono con `aria-label`.
- Páginas nuevas “de contenido” no necesitan ruta: se crean como `pagina` en el admin y viven en `/p/:slug`. Una ruta de archivo solo hace falta si la pantalla tiene estructura fija.
- Borradores: `?preview=true&status=draft`. `usePreview()` lee ese estado.
- Tras cambiar un schema, Strapi reinicia y hay que volver a publicar y revisar permisos Public.

---

## Entornos y despliegue

Tres servicios en Railway (proyecto `zesty-happiness`): `fmgm-server` (rama `main` del servidor), `fmgm-ui` (rama `main` del frontend, **producción**) y `fmgm-ui-rediseno` (rama `rediseno-ui`, instancia de **pruebas** que usa el mismo backend). Regla: nada va a producción sin aprobación, y **el servidor se despliega antes que el frontend**. Detalle en `despliegue.md`.

---

## Panel de administración en español

Los content types y componentes tienen nombres (`displayName`) en español, y cada campo lleva etiqueta y descripción en español. Las etiquetas viven en `fmgm-server/src/admin-labels.ts` y se aplican al arrancar (`applyFieldLabels` en `src/index.ts`) solo si el campo conserva el nombre técnico por defecto, así que lo que alguien edite a mano en el admin no se pisa. Al crear un campo o componente nuevo, agregar su entrada ahí.

---

## Arranque local

```bash
# fmgm-server
pnpm install && cp .env.example .env   # APP_KEYS, JWT, salts
pnpm dev                               # :1337

# fmgm-ui
pnpm install && cp .env.example .env   # VITE_API_URL=http://localhost:1337
pnpm dev                               # :5173
```

Detalle de permisos, contenido inicial y producción: `inicio-rapido.md` y `guia-desarrollo.md` en este mismo directorio. Referencia de campos: `backend.md` (en `fmgm-server/docs`) y `frontend.md` / `dynamic-zones.md` (en `fmgm-ui/docs`).
