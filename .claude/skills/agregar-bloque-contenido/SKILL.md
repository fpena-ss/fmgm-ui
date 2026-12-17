---
name: agregar-bloque-contenido
description: Agrega o modifica un bloque de contenido (componente sections.*) de las páginas de FMGM, tocando servidor y frontend en el orden correcto. Úsala cuando pidan un componente nuevo para el editor, un campo nuevo en un bloque existente o cuando un bloque no aparezca o no traiga imágenes.
---

# Agregar o modificar un bloque de contenido

Un bloque viaja por **cinco lugares** y por **dos repositorios**. Si falta uno, el bloque no se ve, no trae imágenes o Strapi responde 400. Rutas: `fmgm-server` y `fmgm-ui` son carpetas hermanas.

## Pasos (en este orden)

### 1. Servidor (`fmgm-server`)
1. Schema JSON del componente en `src/components/sections/<nombre>.json` (categoría `sections`, `collectionName` `components_sections_<nombre_con_guion_bajo>s`). Incluye siempre `anchorId` (string) y `estilo` (componente `sections.estilo`) para que funcione con el menú y el fondo.
2. Agrega `"sections.<nombre>"` al array `components` del campo `Body` de **cada** content type que deba usarlo: `inicio`, `about-us`, `contact-us`, `tienda`, `linea`, `pagina` (`src/api/<tipo>/content-types/<tipo>/schema.json`).
3. `displayName` en español y etiquetas/descripciones de cada campo en `src/admin-labels.ts` (`COMPONENT_LABELS`). No renombres nombres técnicos existentes.
4. Arranca (`npm run dev`) y revisa que `types/generated/` se regeneró y que el admin muestra el bloque en español.

### 2. Frontend (`fmgm-ui`)
5. Interfaz en `src/interfaces/home.ts` y agrégala a la unión `BodyComponent`.
6. Componente en `src/shared/components/sections/<Nombre>.tsx` (exporta desde `index.ts`). Medios con `MediaRenderer`, enlaces con `SmartLink`, el nodo raíz con `id={anchorId}` y `scroll-mt-36`.
7. `case 'sections.<nombre>':` en `src/shared/components/sections/DynamicZone.tsx` (envuelto por `EstiloWrapper` como los demás).
8. Entrada en `src/api/helpers/bodyPopulate.ts`: populate anidado si el bloque tiene medios o componentes hijos; incluye `mime` y `ext` si el medio puede ser video.

### 3. Verificar
- Crea un ejemplo del bloque en una página de prueba (`/p/prueba-componentes` en local) y comprueba imágenes, enlaces y el ancla.
- `curl -sg "localhost:1337/api/paginas?filters[slug][\$eq]=prueba-componentes&populate[Body][on][sections.<nombre>][populate]=*"` responde 200.
- Frontend: `pnpm lint && pnpm exec tsc -b && pnpm build`.
- Documenta el bloque en `fmgm-ui/docs/dynamic-zones.md` y, si cambia el modelo, en `fmgm-server/docs/backend.md`.

## Despliegue
Primero el servidor, luego el frontend, y solo con aprobación de la persona. Si el bloque ya existe en producción, edítalo en el admin de producción; no lo recrees.

## Errores típicos
- **400 en la API tras desplegar el frontend:** el servidor aún no tiene el componente → despliega el servidor primero.
- **El bloque sale vacío o sin imágenes:** falta el populate en `bodyPopulate.ts`.
- **El bloque no aparece en el selector del admin:** falta agregarlo al `Body` de ese content type.
