---
name: revisar-antes-de-subir
description: Checklist de calidad del frontend de FMGM antes de commitear o subir (lint, tipos, build y revisión de páginas en el navegador). Úsala al terminar un cambio de código del frontend o antes de proponer un push.
---

# Revisar antes de subir (frontend)

1. `git status` y `git diff --stat`: solo los archivos esperados. No incluir `dist/`, `.pnpm-store/`, ni `.env`.
2. Calidad:
   ```bash
   pnpm lint
   pnpm exec tsc -b
   pnpm build
   ```
   Si el lint marca `set-state-in-effect`, calcula el valor derivado en vez de copiarlo a estado con `useEffect`.
3. Con el servidor local corriendo (`VITE_API_URL=http://localhost:1337`) abre en el navegador las rutas afectadas y comprueba: título esperado, **ninguna imagen rota** (`document.images` con `naturalWidth` 0), sin errores nuevos en consola, y el menú/pie intactos.
4. Si tocaste algo visual, mira también un ancho móvil (≈ 390 px) y uno de escritorio (1280 px); restablece el tamaño al terminar.
5. Si el cambio aplica a `main` y a `rediseno-ui`, hazlo en ambas (cherry-pick) y repite 2–3 en cada una.
6. Commit en español, descriptivo. **No hagas push sin preguntar**: `main` redespliega producción; `rediseno-ui` redespliega solo la instancia de pruebas.
7. Tras el push, espera el despliegue en Railway y verifica la URL (200 y páginas sin imágenes rotas).
