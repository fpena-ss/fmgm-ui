# fmgm-ui — Frontend FMGM

Sitio web de la Fundación MGM: **React 19 + TypeScript + Vite 8**, rutas con TanStack Router, datos con TanStack Query y estilos con Tailwind CSS 4. Todo el contenido viene de la API de Strapi (`fmgm-server`).

## Comandos

```bash
pnpm install
cp .env.example .env     # VITE_API_URL=http://localhost:1337 (sin barra final)
pnpm dev                 # http://localhost:5173
pnpm build               # genera dist/
pnpm preview             # sirve el build
pnpm lint                # ESLint 10
pnpm exec tsc -b         # revisión de tipos
```

Requiere Node ≥ 22.12. Si pnpm se queja de la ubicación del store: `pnpm install --store-dir ./.pnpm-store`.

## Estructura

```
src/
├── routes/        # Una ruta por archivo (/, /about-us, /tienda, /contact, /lineas/$slug, /p/$slug)
├── features/      # Pantallas por dominio (header, footer, about-us, tienda…)
├── shared/        # Componentes compartidos y DynamicZone (bloques de contenido)
├── api/           # Servicios, queries y helpers (fetchJson, bodyPopulate)
├── interfaces/    # Tipos de la API
└── providers/     # Query, vista previa y tema (colores y fuentes desde Strapi)
```

Las páginas se arman con bloques desde el admin (`DynamicZone`): sección, banner, cifras, sliders, productos, mapa, formulario, documentos y **contenido con índice**.

## Ramas y entornos

- `main` → producción (`fmgm.up.railway.app`).
- `rediseno-ui` → instancia de pruebas del rediseño (`fmgm-ui-rediseno`), mismo backend.

## Documentación

[Contexto técnico](./docs/contexto-tecnico.md) · [Inicio rápido](./docs/inicio-rapido.md) · [Arquitectura](./docs/arquitectura.md) · [Frontend](./docs/frontend.md) · [Dynamic Zones](./docs/dynamic-zones.md) · [Guía de desarrollo](./docs/guia-desarrollo.md) · [Despliegue](../fmgm-server/docs/despliegue.md)
