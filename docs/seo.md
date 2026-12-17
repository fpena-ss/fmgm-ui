# SEO y compartir en redes

Cómo logra el sitio (una SPA de React) aparecer bien en Google y verse bien al compartirlo en WhatsApp, Facebook, LinkedIn o X.

## Piezas

| Pieza | Dónde | Qué hace |
|-------|-------|----------|
| Componente `shared.seo` | Strapi (`fmgm-server/src/components/shared/seo.json`) | Campos que edita la persona: título para Google, descripción, imagen al compartir y “no mostrar en buscadores”. Está en Inicio, Quiénes somos, Contacto, Tienda, Líneas y Páginas (campo `seo`). |
| `useSeo` | `src/shared/seo/useSeo.ts` | En el navegador: pone título, descripción, canonical, Open Graph, Twitter y robots; se llama en cada página. Actualiza las etiquetas que ya inyectó el servidor, no las duplica. |
| `server/index.mjs` | Servidor de producción (`pnpm start`) | Sirve `dist/` y escribe las mismas etiquetas **dentro del HTML** para buscadores y redes que no ejecutan JavaScript. También entrega `robots.txt`, `sitemap.xml`, 404 reales y datos estructurados (JSON-LD `NGO`). |

## Reglas de contenido (iguales en el navegador y en el servidor)

- **Título:** `metaTitulo` + “ | Fundación MGM”; si no hay, el título de la página + “ | Fundación MGM”. Máx. 70 caracteres (ideal ≤ 60).
- **Descripción:** `metaDescripcion` (máx. 170); si no hay, un extracto del texto de la página (Quiénes somos, Tienda, Líneas); si no, la general.
- **Imagen:** `imagenCompartir` (ideal 1200 × 630); si no hay, la imagen de la línea o la del SEO del Inicio.
- **No indexar:** `noIndexar` agrega `noindex` y saca la página del sitemap.
- Valores generales (título y descripción por defecto) están en `src/shared/seo/seo.ts` y `server/index.mjs`; deben coincidir.

## Qué hace el servidor

- Rutas conocidas: `/`, `/about-us`, `/tienda`, `/contact`, `/lineas/:slug`, `/p/:slug`. Una línea o página inexistente y cualquier otra ruta responden **404** (la SPA muestra su pantalla de error); `/quienes-somos` redirige 301 a `/about-us`.
- Consulta a Strapi con caché de 60 s: los cambios del editor se reflejan en un minuto. Si Strapi no responde, usa el último dato bueno o las metas generales; nunca deja la página sin servir.
- `sitemap.xml` se arma con las líneas y páginas publicadas (sin las marcadas “no indexar”).
- Los archivos de `/assets/` se sirven con caché de un año; el resto, un día; todo con compresión Brotli/gzip.

## Variables

| Variable | Uso |
|----------|-----|
| `PORT` | Puerto (Railway lo define). |
| `API_URL` o `VITE_API_URL` | URL pública de Strapi. |
| `NOINDEX=true` | Instancia de pruebas: `robots.txt` bloquea todo y cada respuesta lleva `X-Robots-Tag: noindex`. **Obligatoria en `fmgm-ui-rediseno`.** |

## Probar en local

```bash
pnpm build
PORT=4173 API_URL=http://localhost:1337 node server/index.mjs
curl -s localhost:4173/about-us | grep -E "<title>|description|og:"   # metas en el HTML
curl -s localhost:4173/sitemap.xml
curl -s -o /dev/null -w "%{http_code}\n" localhost:4173/no-existe      # 404
```

## Checklist al crear una página

1. Rellenar **SEO y compartir en redes** (título, descripción, imagen).
2. Una sola frase clara en la descripción, con la palabra clave y una invitación a entrar.
3. Si es solo de prueba, activar “No mostrar en buscadores”.
4. Verificar con una herramienta de vista previa al compartir (WhatsApp/LinkedIn/Facebook Debugger) después de publicar.

## Pendiente (fase 2)

Un solo `<h1>` por página (hoy el encabezado y la página tienen uno cada uno), `alt` en todas las imágenes, ancho y alto en imágenes (salto de diseño), caché largo para `/uploads` en Strapi, tamaños responsivos y fuente alojada en el propio sitio.
