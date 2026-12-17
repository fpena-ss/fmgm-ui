# Frontend — React

El frontend es una SPA (Single Page Application) construida con React 19, Vite y TanStack Router.

- Código fuente: `fmgm-ui/src/`
- Dev server: `http://localhost:5173`

---

## Estructura de carpetas

```
fmgm-ui/src/
├── api/
│   ├── helpers/         # fetchJson, bodyPopulate, preview
│   ├── queries/         # Hooks de TanStack Query (useXxxQuery)
│   └── services/        # Funciones que llaman a la API de Strapi
├── features/            # Vistas por dominio (una carpeta por página)
│   ├── about-us/
│   ├── contact/
│   ├── footer/
│   ├── header/
│   ├── home/
│   ├── lineas/
│   ├── paginas/
│   └── tienda/
├── interfaces/          # Tipos TypeScript alineados con los schemas de Strapi
├── libs/                # Configuración de librerías (queryClient)
├── providers/           # Providers React (Query, Theme, Preview)
├── routes/              # Definición de rutas (TanStack Router, file-based)
├── shared/              # Componentes, hooks e iconos compartidos
│   ├── components/
│   │   ├── icons/
│   │   └── sections/    # Componentes de Dynamic Zone
│   └── hooks/
├── index.css            # Estilos globales + fix Leaflet
├── main.tsx             # Punto de entrada
└── routeTree.gen.ts     # Generado automáticamente por TanStack Router
```

---

## Rutas

El router usa **file-based routing**: el nombre del archivo en `src/routes/` determina la ruta.

| Archivo | URL | Componente renderizado | Descripción |
|---------|-----|------------------------|-------------|
| `__root.tsx` | (layout) | `Header` + `Footer` + `ScrollToTop` | Layout raíz, envuelve todas las rutas |
| `index.tsx` | `/` | `Home` | Página de inicio |
| `about-us.tsx` | `/about-us` | `AboutUs` | Página "Nosotros" |
| `contact.tsx` | `/contact` | `Contact` | Página de contacto |
| `tienda.tsx` | `/tienda` | `Tienda` | Catálogo de productos |
| `lineas.$slug.tsx` | `/lineas/:slug` | `LineaProyectos` | Línea estratégica con proyectos |
| `p.$slug.tsx` | `/p/:slug` | `PaginaGenerica` | Páginas genéricas creadas desde Strapi |

### `ScrollToTop`

El componente `ScrollToTop` en `__root.tsx` hace `window.scrollTo({ top: 0, behavior: 'instant' })` automáticamente cada vez que cambia `location.pathname`. Los links tipo `anchor` no cambian el pathname, por lo que no se ven afectados.

---

## Features

Cada feature es una carpeta en `src/features/` con sus propios componentes. Los features no se importan entre sí; se comunican únicamente a través de la capa `shared/`.

### `header`

**Componente principal**: `Header.tsx`

Renderiza el menú de navegación superior. El componente `NavLink` interno maneja los diferentes tipos de link (`internal`, `anchor`, `external`, `dropdown`). Usa `useRouterState()` para detectar la ruta activa y resaltar el link correcto.

### `footer`

**Componente principal**: `Footer.tsx`

Renderiza el pie de página con logo, redes sociales, links legales y documentos adjuntos.

### `home`

**Componente principal**: `Home.tsx`

Renderiza la página de inicio cargando el campo `Body` de la Single Type `inicio` y delegando a `<DynamicZone>`.

### `about-us`

**Componente principal**: `AboutUs.tsx`

Renderiza la página institucional con secciones de imagen y texto, más el campo `Body` dinámico.

### `contact`

**Componente principal**: `Contact.tsx`

Muestra la información de contacto con imagen, datos del negocio y el campo `Body` dinámico.

### `tienda`

**Componentes**: `Tienda.tsx`, `ProductoCard.tsx`

- `Tienda.tsx`: carga la configuración de la tienda y los productos. Incluye selector de vista (`VistaSelectorProductos`), lista de productos y campo `Body` dinámico.
- `ProductoCard.tsx`: renderiza un producto en tres vistas posibles:
  - **`grid`**: tarjeta grande con imagen principal, galería de miniaturas, descripción y botón de compra.
  - **`compacto`**: tarjeta pequeña con imagen y navegación de imágenes en hover.
  - **`lista`**: fila horizontal con imagen pequeña y navegación en hover.

### `lineas`

**Componentes**: `LineaProyectos.tsx`, `ProyectoCard.tsx`

`LineaProyectos.tsx` carga una línea por `slug`, muestra su imagen, descripción y sus proyectos en una grilla de `ProyectoCard`. También renderiza el campo `Body` dinámico de la línea.

### `paginas`

**Componente principal**: `PaginaGenerica.tsx`

Carga una página genérica por `slug` y renderiza únicamente su `Body` con `<DynamicZone>`. Es la página más "pura" en términos de Dynamic Zones.

---

## Capa de datos (API)

### Servicios (`src/api/services/`)

Cada servicio es un módulo TypeScript con funciones `async` que construyen la URL y llaman a `fetchJson`:

```ts
// Ejemplo: home.service.ts
export const getHome = async () => {
    const query = qs.stringify({ populate: { Body: bodyPopulate } }, { encodeValuesOnly: true });
    return fetchJson(buildApiUrl('/api/inicio', query));
};
```

| Servicio | Función(es) exportada(s) |
|----------|--------------------------|
| `home.service.ts` | `getHome()` |
| `tienda.service.ts` | `getTiendaConfig()`, `getProductos()` |
| `about-us.service.ts` | `getAboutUs()` |
| `contact-us.service.ts` | `getContactUs()` |
| `header.service.ts` | `getHeaderMenu()` |
| `footer.service.ts` | `getFooter()` |
| `lineas.service.ts` | `getLineas()`, `getProyectosPorLinea(slug)`, `getLineaPorSlug(slug)` |
| `paginas.service.ts` | `getPaginaPorSlug(slug)` |
| `theme.service.ts` | `getTheme()` |

### Queries (`src/api/queries/`)

Cada query es un hook de TanStack Query que envuelve el servicio correspondiente:

```ts
// Ejemplo: home.query.ts
export const useHomeQuery = () => {
    return useQuery({
        queryKey: ['home'],
        queryFn: getHome,
    });
};
```

El cliente de query (`src/libs/queryClient.ts`) tiene configurado:
- `staleTime: 5 minutos` — datos del CMS raramente cambian.
- `refetchOnWindowFocus: false` — no re-fetear al cambiar de pestaña.

### Helpers

#### `fetchJson` (`src/api/helpers/fetchJson.ts`)

```ts
export const fetchJson = async (url: string): Promise<any> => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    return res.json();
};
```

Lanza un error si Strapi responde con 4xx o 5xx, de modo que TanStack Query marca el estado como `error`.

#### `buildApiUrl` (`src/api/helpers/preview.ts`)

Construye la URL completa: `VITE_API_URL + endpoint + '?' + query + [&status=draft]`.

#### `bodyPopulate` (`src/api/helpers/bodyPopulate.ts`)

Objeto de populate para el campo `Body` (Dynamic Zone). Se importa en cada servicio que necesita poblar ese campo. Ver [Dynamic Zones](./dynamic-zones.md).

---

## Providers

Los providers se componen en `ProvidersLayer.tsx` en este orden de anidamiento:

```
QueryClientProvider (TanStack Query)
  └── PreviewProvider (contexto de modo preview)
        └── ThemeProvider (colores dinámicos desde el CMS)
              └── {children} (toda la app)
```

### `ThemeProvider`

Carga el content type `theme` y aplica los colores como variables CSS en el `<html>`. Los colores se consumen en Tailwind vía variables CSS. También carga las fuentes de títulos y textos subidas en Strapi (`@font-face`); sin ellas se usa Poppins.

### `PreviewProvider`

Lee los parámetros `?preview=true&status=draft` de la URL y los expone via `usePreview()`. Permite previsualizar borradores de contenido de Strapi.

### `QueryClientProvider`

Proveído por TanStack Query. Gestiona el caché global de todas las queries.

---

## Hooks compartidos

### `usePreview()` (`src/shared/hooks/usePreview.ts`)

```ts
const { isPreview, status } = usePreview();
```

Retorna si el modo preview está activo y el status (`'published'` | `'draft'`).

### `useSlider(items, autoplayMs?)` (`src/shared/hooks/useSlider.ts`)

Hook para controlar un slider/carrusel:

```ts
const { activeIndex, prev, next, goTo, isPaused, pause, resume } = useSlider(items, 5000);
```

Usado por `SliderSection`, `MediaSlider` y `TextSliderSection`.

---

## Componentes compartidos

### `DynamicZone` (`src/shared/components/sections/DynamicZone.tsx`)

Recibe un array de `BodyComponent[]` y renderiza el componente React correspondiente para cada elemento según su `__component`:

```tsx
<DynamicZone components={data.Body} />
```

### `MediaRenderer` (`src/shared/components/MediaRenderer.tsx`)

Renderiza un medio (imagen o video) detectando el tipo por `media.mime`:

```tsx
<MediaRenderer media={imagen} className="w-full rounded-lg" />
```

Si `mime` empieza por `video/`, renderiza un `<video controls playsInline>`. Si no, un `<img loading="lazy">`.

### `VistaSelectorProductos` (`src/shared/components/VistaSelectorProductos.tsx`)

Botones para cambiar entre vistas `grid`, `compacto` y `lista` del catálogo.

### `WhatsAppIcon` (`src/shared/components/icons/WhatsAppIcon.tsx`)

Icono SVG de WhatsApp compartido entre `ProductoCard` y `Tienda`.

---

## Alias de importación

Configurados en `vite.config.ts` y `tsconfig.app.json`:

| Alias | Ruta real |
|-------|-----------|
| `@` | `src/` |
| `@api` | `src/api/` |
| `@features` | `src/features/` |
| `@shared` | `src/shared/` |
| `@interfaces` | `src/interfaces/` |
| `@providers` | `src/providers/` |
| `@libs` | `src/libs/` |

Ejemplo de uso:

```ts
import { useHomeQuery } from '@api/queries/home.query';
import { DynamicZone } from '@shared/components/sections/DynamicZone';
import type { Home } from '@interfaces/home';
```

---

## Interfaces TypeScript

Las interfaces en `src/interfaces/` replican la estructura de los schemas de Strapi, garantizando type-safety en todo el frontend.

| Archivo | Exportaciones principales |
|---------|--------------------------|
| `home.ts` | `Section`, `SliderSection`, `MediaSlider`, `TextSliderSection`, `ListaProductos`, `GaleriaDocumentos`, `FormularioEmbebido`, `Mapa`, `BodyComponent`, `VistaProductos`, `vistaProductosClasses` |
| `tienda.ts` | `Producto`, `TiendaConfig` |
| `lineas.ts` | `Linea`, `Proyecto` |
| `menu.ts` | `MenuLink`, `DropdownItem`, `NavType` |
| `shared.ts` | `Logo` (media con campos `mime`, `ext`) |
| `theme.ts` | `ThemeResponse` |
| `paginas.ts` | `Pagina` |

### `VistaProductos` y `vistaProductosClasses`

```ts
// src/interfaces/home.ts
export type VistaProductos = 'grid' | 'compacto' | 'lista';

export const vistaProductosClasses: Record<VistaProductos, string> = {
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
    compacto: 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4',
    lista: 'flex flex-col gap-3',
};
```

Importar `vistaProductosClasses` en lugar de redefinir el objeto en cada componente.
