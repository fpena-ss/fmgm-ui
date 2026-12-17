---
name: desplegar-y-verificar
description: Procedimiento para publicar cambios de FMGM en Railway y comprobar que producción y la instancia de pruebas funcionan (orden servidor→frontend, estados de despliegue, revisión de API y sitio). Úsala cuando la persona apruebe subir cambios o pregunte por el estado de un despliegue.
---

# Desplegar y verificar (Railway)

**Solo con aprobación explícita de la persona.** Referencia: `fmgm-server/docs/despliegue.md`.

## Orden
1. Servidor (`fmgm-server`, `main`) → esperar `SUCCESS` (≈ 2–3 min).
2. Frontend de producción (`fmgm-ui`, `main`) → `SUCCESS` (≈ 30–60 s).
3. Instancia de pruebas (`fmgm-ui`, `rediseno-ui` → servicio `fmgm-ui-rediseno`) cuando aplique. No toca producción.

## Subir y esperar
```bash
git push origin <rama>
```
Estado con el conector de Railway (`list-deployments` del servicio). Un despliegue fallido no tumba el anterior: sigue sirviendo. Si falla, `get-deployment-diagnosis` y los logs (`railql-query`).

## Verificar
- API de producción (`https://fmgm-server.up.railway.app`): `/api/about-us`, `/api/inicio`, `/api/footer`, `/api/header-menu`, `/api/theme`, `/api/tienda` con datos; colecciones `lineas`, `proyectos`, `productos`, `paginas` con los mismos conteos que antes (usa `curl -g` con corchetes).
- Admin de producción abre (`/admin`); si hay sesión, guarda un registro de prueba solo si se acordó.
- Sitio (`https://fmgm.up.railway.app` o la URL de pruebas): rutas principales cargan, **ninguna imagen rota** y títulos esperados.
- Log de arranque del servidor: `Version 5.x (node v22…)`.

## Si algo falla
Revertir el commit en `main` (`git revert`) y volver a subir con aprobación; la base de datos no cambia en actualizaciones menores. No cambies variables de entorno de producción sin preguntar.
