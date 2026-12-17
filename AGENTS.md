# FMGM — Frontend (fmgm-ui)

SPA React 19 + TypeScript + Vite 8 (pnpm, Node ≥ 22.12) con TanStack Router y Query y Tailwind 4. No tiene base de datos: pide JSON a Strapi (`../fmgm-server`, repositorio aparte) y lo renderiza.

## Comandos

```bash
pnpm install                    # si falla por el store: pnpm install --store-dir ./.pnpm-store
cp .env.example .env            # VITE_API_URL=http://localhost:1337 (sin barra final)
pnpm dev                        # http://localhost:5173
pnpm lint && pnpm exec tsc -b && pnpm build
```

## Dónde está cada cosa

- `src/routes/`: una ruta por archivo (`/`, `/about-us`, `/tienda`, `/contact`, `/lineas/$slug`, `/p/$slug`). `routeTree.gen.ts` se genera solo.
- `src/features/<dominio>/components`: pantalla de cada página. Los features no se importan entre sí; lo compartido va en `src/shared`.
- `src/shared/components/sections/DynamicZone.tsx`: `switch` por `__component` que monta cada bloque. Aquí se registran los bloques nuevos.
- `src/api/{services,queries,helpers}`: capa de datos. Todo pasa por `fetchJson` + `buildApiUrl`. `helpers/bodyPopulate.ts` es el populate compartido del `Body`.
- `src/interfaces/`: tipos de la API (`home.ts` tiene la unión `BodyComponent`).
- `src/providers/ThemeProvider.tsx`: colores y fuentes desde el single type `theme` (sin fuentes subidas se usa Poppins).
- `server/index.mjs`: servidor de producción (`pnpm start`): sirve `dist/` y entrega metas por ruta, `robots.txt`, `sitemap.xml` y 404 reales. Las metas del navegador salen de `src/shared/seo/useSeo.ts` (ver `docs/seo.md`).
- `docs/`: `contexto-tecnico.md`, `frontend.md`, `dynamic-zones.md`, `guia-desarrollo.md`, `arquitectura.md`, `inicio-rapido.md`.

## Convenciones

- Las URLs de medios de Strapi son relativas: prefija `VITE_API_URL`. Imagen o video se decide con `mime` (`MediaRenderer`).
- Cualquier URL que venga del CMS se muestra con `SmartLink` (acepta externas, `mailto:`, anclas e internas).
- `<img>` con `loading="lazy"`; botones de solo icono con `aria-label`.
- Cada página nueva llama a `useSeo(...)` y su servicio hace populate de `seo`; si agregas una ruta, añádela también a `metaForRoute` y al sitemap en `server/index.mjs`.
- Páginas “de contenido” nuevas no necesitan ruta: se crean como `pagina` en el admin y viven en `/p/:slug`.
- Los archivos de `src/routes` pueden exportar `Route` y su componente (la regla `react-refresh` está desactivada ahí).
- Estado derivado: no uses `useEffect` para copiar props/consultas a `useState` (el lint lo marca); calcula el valor directamente.

## Al agregar o cambiar un bloque de contenido

Skill `agregar-bloque-contenido`: interfaz en `home.ts`, componente, `case` en `DynamicZone.tsx` y entrada en `bodyPopulate.ts`. El servidor se despliega primero.

## Verificar un cambio

`pnpm lint && pnpm exec tsc -b && pnpm build`, y abre en el navegador las rutas afectadas (sin imágenes rotas ni errores en consola). Skill `revisar-antes-de-subir`.

## Ramas

- `main`: producción (diseño anterior).
- `rediseno-ui`: rediseño, desplegado en la instancia de pruebas. Si un cambio aplica a ambos, haz el commit en una y `git cherry-pick` en la otra (los archivos pueden diferir: resuelve conflictos a mano).

## Skills y agentes disponibles

Skills en `.claude/skills/` (Claude Code) y reglas en `.cursor/rules/` (Cursor). Agentes en `.claude/agents/`.

## Reglas que no se rompen

1. **Nada a producción sin aprobación explícita de la persona.** Hacer `git push` a `main` redespliega producción (también si solo cambia documentación). Antes de subir, pregunta.
2. **Servidor antes que frontend.** Si el frontend pide un componente que el servidor aún no conoce, Strapi responde 400 y la página falla.
3. **No guardar secretos** (claves, tokens, `.env`, contraseñas) en el repo ni en mensajes. Las sesiones del admin se usan por cookie; nunca imprimir tokens.
4. **No renombrar nombres técnicos de la API** (por ejemplo `sections.silder-section` se escribe así a propósito). Los nombres en español son solo `displayName` y etiquetas.
5. **El contenido de producción se edita desde su admin**, no desde el código. No sobrescribir borradores que la persona no pidió tocar.
6. **Cambiar un schema implica tocar los dos repos** (ver la skill `agregar-bloque-contenido`).
7. Archivos personales de la persona (Descargas, comprobantes) no se suben ni se usan como contenido.

## Entornos (Railway)

| Servicio | Rama | Qué es |
|----------|------|--------|
| `fmgm-server` | `main` de fmgm-server | API y admin de producción |
| `fmgm-ui` | `main` de fmgm-ui | Sitio de producción (diseño anterior) |
| `fmgm-ui-rediseno` | `rediseno-ui` de fmgm-ui | Instancia de pruebas del rediseño, mismo backend |

Detalle y procedimientos: `fmgm-server/docs/despliegue.md`.

## Idioma y estilo

- Documentación, mensajes de commit y textos de la interfaz en **español**.
- Código (identificadores) en inglés o español según el archivo existente; seguir lo que haya alrededor.
- Commits cortos y descriptivos. Revisar con `git status` antes de commitear y no incluir archivos generados no deseados.
