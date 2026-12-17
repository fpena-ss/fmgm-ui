---
name: actualizar-dependencias-frontend
description: Actualiza las librerías del frontend de FMGM (pnpm) sin romper el build, separando actualizaciones compatibles de saltos de versión mayor. Úsala cuando pidan actualizar paquetes, subir Vite/ESLint/React o revisar `pnpm outdated`.
---

# Actualizar dependencias del frontend

1. `pnpm outdated` (usa `--store-dir ./.pnpm-store` si pnpm se queja del store).
2. **Compatibles primero:** `pnpm update --store-dir ./.pnpm-store` (respeta los rangos de `package.json`).
3. **Saltos mayores de a uno**, comprobando antes `npm view <paquete>@<versión> engines peerDependencies`:
   - ESLint y plugins (peer de `typescript-eslint`, `react-hooks`, `react-refresh`).
   - Vite + `@vitejs/plugin-react` van juntos (plugin-react 6 exige Vite 8). Node ≥ 22.12.
   - TypeScript: `typescript-eslint` limita la versión; hoy tope 6.0.
   - `@types/node` debe seguir al Node real de despliegue (22).
4. Tras cada paso: `pnpm lint && pnpm exec tsc -b && pnpm build`, y revisa en el navegador Inicio, Quiénes somos, Tienda, Contacto, una página `/p/…` y una línea.
5. Un commit por salto mayor; el último ajuste de Node en `.node-version`/`engines`.
6. Aplica en `main` y en `rediseno-ui` (cherry-pick) y vuelve a probar en cada una: pueden diferir.
7. **Pregunta antes de subir.** `main` redespliega producción; `rediseno-ui` la instancia de pruebas. Verifica ambas URLs después.
