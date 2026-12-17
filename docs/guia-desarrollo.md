# Guía de Desarrollo

Esta guía cubre las convenciones del proyecto y los flujos de trabajo más comunes para extenderlo.

---

## Convenciones generales

### Nomenclatura de archivos

| Tipo | Convención | Ejemplo |
|------|------------|---------|
| Componentes React | PascalCase + `.tsx` | `ProductoCard.tsx` |
| Hooks | camelCase, prefijo `use` + `.ts` | `useSlider.ts` |
| Servicios de API | kebab-case + `.service.ts` | `tienda.service.ts` |
| Queries (hooks) | kebab-case + `.query.ts` | `tienda.query.ts` |
| Interfaces TS | kebab-case + `.ts` | `tienda.ts` |
| Schemas Strapi | kebab-case + `.json` | `lista-productos.json` |
| Rutas (TanStack) | kebab-case (parámetros con `$`) | `lineas.$slug.tsx` |

### Estructura de un feature

Cada feature en `src/features/<nombre>/` contiene solo lo propio del dominio:

```
features/tienda/
└── components/
    ├── Tienda.tsx        # Componente de la página (conectado al router)
    └── ProductoCard.tsx  # Sub-componente interno del feature
```

- Los componentes compartidos entre features van en `src/shared/components/`.
- Los features **no se importan entre sí**. Si algo se necesita en varios places, se mueve a `shared/`.

### Imports — usar siempre los alias

```ts
// Correcto
import { useHomeQuery } from '@api/queries/home.query';
import { DynamicZone } from '@shared/components/sections/DynamicZone';
import type { Section } from '@interfaces/home';

// Incorrecto — ruta relativa innecesariamente larga
import { DynamicZone } from '../../../shared/components/sections/DynamicZone';
```

### Estilo (Tailwind)

- Usar clases de Tailwind directamente en el JSX.
- Para valores repetidos entre componentes (como `vistaProductosClasses`), extraer a `src/interfaces/` o `src/shared/`.
- Los colores del tema se aplican como variables CSS desde `ThemeProvider`. Usar las clases Tailwind configuradas (`fmgm-blue`, `fmgm-green`, `fmgm-lime`, etc.).

---

## Flujo: agregar una nueva página estática (hardcoded)

Las páginas estáticas son aquellas con estructura fija, cuyo contenido solo puede cambiarse editando código.

1. **Crear el archivo de ruta** en `fmgm-ui/src/routes/`:

```tsx
// src/routes/nueva-pagina.tsx
import { createFileRoute } from '@tanstack/react-router';
import { NuevaPagina } from '@features/nueva-pagina/components/NuevaPagina';

export const Route = createFileRoute('/nueva-pagina')({
    component: NuevaPagina,
});
```

2. **Crear el componente** en `src/features/nueva-pagina/components/NuevaPagina.tsx`:

```tsx
export const NuevaPagina = () => {
    return (
        <div>
            <h1>Nueva Página</h1>
        </div>
    );
};
```

3. TanStack Router detectará el nuevo archivo automáticamente y regenerará `routeTree.gen.ts`.

4. **Agregar el link al menú** en Strapi: Admin → Header Menu → agregar link con `navType: internal` y `url: /nueva-pagina`.

---

## Flujo: agregar una nueva página genérica (desde Strapi Admin)

Las páginas genéricas usan la ruta `/p/:slug` y son 100% configurables sin tocar código.

1. En Strapi Admin, ve a **Content Manager → Páginas → Create new entry**.
2. Escribe el `titulo` (el `slug` se genera automáticamente).
3. Agrega componentes al campo `Body` usando la Dynamic Zone.
4. Haz clic en **Publish**.
5. La página estará disponible en `http://localhost:5173/p/<slug>`.
6. Para agregar al menú: Admin → Header Menu → link con `navType: internal` y `url: /p/<slug>`.

> No se requiere ningún cambio de código.

---

## Flujo: agregar un nuevo componente de Dynamic Zone

Ver la guía detallada en [Dynamic Zones — Checklist](./dynamic-zones.md#checklist-agregar-un-nuevo-componente-de-dynamic-zone).

Resumen de los 5 pasos:

1. Crear `schema.json` en `fmgm-server/src/components/sections/`.
2. Agregar el componente al array `components` del campo `Body` en los schemas afectados.
3. Agregar la interface TypeScript y actualizar `BodyComponent` en `src/interfaces/home.ts`.
4. Crear el componente React en `src/shared/components/sections/`.
5. Agregar el `case` en `DynamicZone.tsx` y la entrada en `bodyPopulate.ts`.

---

## Flujo: agregar un nuevo content type en Strapi

Para páginas con estructura completamente diferente (no cubierta por la Dynamic Zone):

1. **Crear en Strapi Admin**: Content-Type Builder → Create new collection/single type.
2. Strapi genera el schema en `fmgm-server/src/api/<nombre>/content-types/<nombre>/schema.json`.
3. **Habilitar permisos**: Settings → Roles → Public → habilitar `find` (y `findOne` si aplica).
4. **Crear el servicio** en `fmgm-ui/src/api/services/<nombre>.service.ts`:

```ts
import qs from 'qs';
import { buildApiUrl } from '@api/helpers/preview';
import { fetchJson } from '@api/helpers/fetchJson';

export const getMiRecurso = async () => {
    const query = qs.stringify({ populate: '*' }, { encodeValuesOnly: true });
    return fetchJson(buildApiUrl('/api/<nombre>', query));
};
```

5. **Crear el query hook** en `fmgm-ui/src/api/queries/<nombre>.query.ts`:

```ts
import { useQuery } from '@tanstack/react-query';
import { getMiRecurso } from '@api/services/<nombre>.service';

export const useMiRecursoQuery = () => {
    return useQuery({
        queryKey: ['<nombre>'],
        queryFn: getMiRecurso,
    });
};
```

6. **Crear las interfaces** en `fmgm-ui/src/interfaces/<nombre>.ts`.
7. **Crear la ruta y el componente** (ver flujo de página estática).

---

## Flujo: gestión de medios (imágenes y videos)

### Subir medios en Strapi

Los medios se suben desde:
- **Media Library** (Admin → Media Library)
- **Directamente en un campo** de tipo `media` al editar un contenido

Los medios se almacenan en `fmgm-server/public/uploads/`.

### Consumir medios en el frontend

Las URLs de medios son relativas al servidor Strapi. Siempre prefijar con `VITE_API_URL`:

```tsx
// Incorrecto
<img src={producto.imagenes[0].url} />

// Correcto
<img src={`${import.meta.env.VITE_API_URL}${producto.imagenes[0].url}`} />
```

### Usar `MediaRenderer` para imágenes y videos

Si el campo permite tanto imágenes como videos (campo con `allowedTypes: ["images", "videos"]`), usa el componente `MediaRenderer`:

```tsx
import { MediaRenderer } from '@shared/components/MediaRenderer';

// Detecta automáticamente si es imagen o video
<MediaRenderer media={producto.imagenes[0]} className="w-full rounded-lg" />
```

Para que funcione, el campo debe popularse con `mime` y `ext`:

```ts
// En el servicio, en el populate:
imagenes: { fields: ['url', 'alternativeText', 'mime', 'ext'] }
```

### Agregar soporte a video en un campo existente

1. En el schema de Strapi, agregar `"videos"` al array `allowedTypes`:

```json
"imagenes": {
  "type": "media",
  "multiple": true,
  "allowedTypes": ["images", "videos"]
}
```

2. En el servicio, incluir `mime` y `ext` en el populate.
3. Reemplazar `<img>` por `<MediaRenderer>` en el componente React.

---

## Flujo: gestión de productos

### Flags de visibilidad

Los productos tienen dos flags booleanos:

| Flag | Valor | Comportamiento en UI |
|------|-------|----------------------|
| `disponible` | `true` (default) | Producto visible |
| `disponible` | `false` | Producto **oculto** completamente (filtrado en el servicio) |
| `hayStock` | `true` (default) | Producto disponible para comprar |
| `hayStock` | `false` | Muestra badge "Sin stock", botón de compra deshabilitado |

El filtrado de `disponible` se hace en `tienda.service.ts` con:

```ts
filters: { disponible: { $ne: false } }
```

### Destacados

Los productos con `destacado: true` aparecen primero en la lista. El orden es:

1. Destacados (`destacado: true`)
2. Resto, ordenados por nombre

Esto se controla en el componente `ListaProductos.tsx`:

```ts
const destacados = productos.filter(p => p.destacado);
const resto = productos.filter(p => !p.destacado);
```

---

## Flujo: modificar el menú de navegación

El menú se gestiona completamente desde Strapi Admin:

1. Admin → Content Manager → Header Menu.
2. En el campo `links`, agregar/editar/reordenar items.
3. Tipos de link disponibles (`navType`):
   - `internal` — navegación interna SPA (ej: `/tienda`)
   - `anchor` — scroll a una sección (ej: `#servicios`)
   - `external` — nueva pestaña (ej: `https://...`)
   - `dropdown` — menú desplegable; configurar `subItems`
4. Publicar los cambios.

> El frontend refresca el menú con el `staleTime` de 5 minutos. En desarrollo, recargar la página para ver cambios inmediatos.

---

## Buenas prácticas

### Siempre verificar errores de HTTP

Usar `fetchJson` en lugar de `fetch(...).then(r => r.json())`. `fetchJson` lanza un error si `response.ok === false`, lo que TanStack Query captura y expone en `error`.

### No re-definir `vistaProductosClasses`

Importar desde `@interfaces/home`:

```ts
import { vistaProductosClasses } from '@interfaces/home';
const containerClass = vistaProductosClasses[vista];
```

### Imágenes con `loading="lazy"`

Todos los `<img>` estáticos deben tener `loading="lazy"`. `MediaRenderer` ya lo incluye automáticamente.

### `scroll-mt-20` en componentes con `anchorId`

Todos los componentes ancorables deben tener `scroll-mt-20` en el elemento raíz para compensar el header fijo:

```tsx
<section id={anchorId || undefined} className="w-full py-12 scroll-mt-20">
```

### Accesibilidad en botones sin texto

Los botones con solo íconos o caracteres deben tener `aria-label`:

```tsx
<button aria-label="Imagen anterior">‹</button>
<button aria-label="Imagen siguiente">›</button>
```

### `aria-hidden="true"` en SVGs decorativos

```tsx
<svg aria-hidden="true" ...>...</svg>
```

---

## Entorno de producción

Producción y pruebas corren en Railway; el procedimiento completo (orden de despliegue, ramas, variables y actualizaciones) está en [Despliegue y actualizaciones](../../fmgm-server/docs/despliegue.md). Resumen:

### Backend

1. Variables de entorno de producción (`DATABASE_CLIENT=postgres`, `DATABASE_URL`, claves y sales) y un volumen para `public/uploads`.
2. Node 22 (`.node-version`).
3. `npm run build` compila el admin y `npm run start` inicia el servidor.

### Frontend

1. `VITE_API_URL` con la URL pública del servidor Strapi (sin barra final).
2. Node 22 (`.node-version`). `pnpm install && pnpm build` genera `dist/`.
3. Servir `dist/` como sitio estático.

> El servidor estático debe redirigir todas las rutas a `index.html` (routing del lado del cliente).

## Antes de subir cambios

```bash
pnpm lint          # ESLint 10
pnpm exec tsc -b   # tipos
pnpm build         # compilación de Vite 8
```
