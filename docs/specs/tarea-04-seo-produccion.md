# Spec: Tarea 04 — Contenido real de Yogurvo, Favicon y SEO base

## Objetivo único
Afinar el texto del caso de estudio **Yogurvo (v1 → v2)** con hechos reales de `docs/01-PRD.md`, añadir metaetiquetas Open Graph básicas, `theme-color` y favicon SVG en `index.html`, y crear los archivos `assets/img/favicon.svg` y `robots.txt` para dejar el sitio listo para desplegar en Vercel.

## Archivos permitidos
- Modificar: `index.html`
- Crear:
  - `assets/img/favicon.svg`
  - `robots.txt`

## Restricciones
- **NO tocar** `css/styles.css`, `js/main.js`, `AGENTS.md` ni ningún archivo en `docs/`.
- **NO cambiar** los placeholders de contacto (`https://wa.me/58XXXXXXXXXX` ni `correo@ejemplo.com`); el usuario los reemplazará manualmente antes del commit por privacidad.
- **NO agregar** `og:url`, `og:image` ni `sitemap.xml` todavía (se agregarán solo cuando exista la URL real de producción en Vercel).
- **NO modificar** clases CSS, IDs (`#inicio`, `#proyectos`, `#contacto`, `#copy-email`), estructura semántica (`<h1>`, `<h2>`, `<h3>`, `<article>`, `<dl>`) ni el orden de los `<script ... defer>` en `index.html`.
- **En `index.html`:**
  - Agregar en `<head>`: `<meta name="theme-color" content="#0B0F0D" />`, `<link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg" />`, y las etiquetas `og:type` (`website`), `og:locale` (`es_ES`), `og:title` y `og:description`.
  - Actualizar los tres `<dd>` de **Yogurvo (v1 → v2)** (Problema, Solución y Resultado) con hechos reales sin métricas inventadas: reemplazar el control en lápiz y papel de un emprendimiento real, evolucionando de v1 a v2 con módulos de inventario, ventas, cobros, reportes y autenticación.
  - Mantener `index.html` en menos de 160 líneas (límite máximo de `AGENTS.md`: 300).
- **En `assets/img/favicon.svg`:** SVG minimalista (`viewBox="0 0 64 64"`, menos de 15 líneas, sin scripts ni enlaces externos) usando únicamente los colores de `docs/04-DESIGN.md` (`#0B0F0D` de fondo con bordes redondeados y marca geométrica o letra `B` en `#22C55E`).
- **En `robots.txt`:** Únicamente `User-agent: *` y `Allow: /` (sin líneas `Sitemap:` con URLs ficticias).

## Reglas de ejecución
- Leer primero `AGENTS.md`, `docs/01-PRD.md`, `docs/04-DESIGN.md` e `index.html`.
- Si algo resulta ambiguo, preguntar en máximo 3 puntos antes de crear o editar archivos.
- Presentar un plan breve (máximo 5 líneas) antes de aplicar cambios.
- Escribir lo mínimo necesario y validar sintaxis HTML/SVG, presencia de las etiquetas requeridas y `git status` para confirmar que solo se tocaron/crearon los 3 archivos permitidos.

## Reporte obligatorio
Al terminar, responder obligatoriamente con dos bloques:
1. **Qué se probó con éxito:** qué etiquetas, archivos creados, conteo de líneas y comprobaciones de alcance (`git status`) verificaste realmente.
2. **Qué NO se pudo probar:** qué aspectos requieren navegador real o despliegue en producción (visualización del favicon en pestaña, vista previa real de Open Graph en WhatsApp/LinkedIn, datos reales de contacto y puntuación de Lighthouse).