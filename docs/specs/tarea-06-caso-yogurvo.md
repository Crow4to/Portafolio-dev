# Spec: Tarea 06 — Caso de estudio Yogurvo (proyectos/yogurvo.html)

## Objetivo único
Crear la página dedicada del caso de estudio **Yogurvo (v1 → v2)** en `proyectos/yogurvo.html` con las 5 capturas WebP de `assets/img/yogurvo/`, enlazarla desde la tarjeta de Yogurvo en `index.html`, añadir los estilos mínimos necesarios en `css/styles.css` y registrar la nueva URL en `sitemap.xml`.

## Archivos permitidos
- Crear:
  - `proyectos/yogurvo.html`
- Modificar:
  - `index.html`
  - `css/styles.css`
  - `sitemap.xml`

## Restricciones
- **NO tocar** `js/main.js`, `AGENTS.md`, `robots.txt`, `assets/img/favicon.svg`, `assets/img/og-card.png`, los `.webp` en `assets/img/yogurvo/` ni ningún archivo en `docs/`.
- **NO agregar** frameworks, librerías externas, nuevos archivos JS ni scripts temporales dentro del repositorio.
- **Límite de líneas (`AGENTS.md`):** ningún archivo (`proyectos/yogurvo.html`, `index.html` ni `css/styles.css`) puede superar las **300 líneas**.
- **Privacidad estricta:** prohibido escribir URLs de instancias de Supabase (`*.supabase.co`), correos distintos a `Crow4to.dev@gmail.com`, direcciones físicas o nombres/teléfonos de clientes o proveedores.
- **En `proyectos/yogurvo.html`:**
  - Rutas relativas correctas subiendo un nivel (`../css/styles.css`, `../js/main.js`, `../assets/img/favicon.svg`, `../assets/img/yogurvo/...`, `../index.html`).
  - `<head>` completo para SEO y redes: `title`, `description`, `theme-color` (`#0B0F0D`), `canonical` (`https://portafolio-dev-murex.vercel.app/proyectos/yogurvo.html`), Open Graph (`og:type`, `og:locale`, `og:site_name`, `og:url`, `og:title`, `og:description`, `og:image` apuntando a `https://portafolio-dev-murex.vercel.app/assets/img/og-card.png`) y `twitter:card`.
  - Cargar `anime.js@3.2.2` con `defer` justo antes de `../js/main.js` con `defer` (mismo orden que `index.html`).
  - Cabecera reutilizando `.site-header` con marca `Beck` hacia `../index.html` y navegación hacia `../index.html`, `../index.html#proyectos` y `#contacto`.
  - Jerarquía estricta: un solo `<h1>` (**Yogurvo (v1 → v2)**), `<h2>` por sección y `<h3>` solo donde corresponda.
  - Secciones claras y escaneables (mobile-first, baja carga cognitiva):
    1. **Introducción (`id="inicio"`):** resumen ejecutivo de la evolución real (de control en lápiz y papel y v1 monolítica en un solo HTML/Firebase a v2 modular en producción) + enlace al repositorio `https://github.com/Crow4to/Yogurvo` (`target="_blank" rel="noopener noreferrer"`) y botón de regreso al portafolio.
    2. **Recorrido del producto (Galería de 5 `<figure>`):** mostrar las 5 capturas WebP con `width` y `height` reales leídos directamente de cada archivo `.webp`, `alt` descriptivo, `decoding="async"`, **sin** `loading="lazy"` en la primera (`01-venta-rapida.webp`) y **con** `loading="lazy"` en las otras cuatro (`02-armador-compra.webp`, `03-inventario.webp`, `04-reportes-cierre.webp`, `05-gestion-tasa.webp`), cada una con un `<figcaption>` concreto que explique qué problema operativo resuelve.
    3. **Arquitectura, seguridad y UX aplicada:** lista concisa de hechos verificables — React 19, TypeScript estricto, Tailwind CSS v4, Vite, Zod, `anime.js` v4, PWA y Supabase PostgreSQL; 12 tablas con RLS por usuario y migraciones SQL versionadas; mutaciones financieras y de inventario 100% vía RPCs `SECURITY DEFINER` (ventas, abonos FIFO, compras, anulaciones auditadas sin `DELETE`, retiros y respaldos); 21 hallazgos de seguridad cerrados (PKCE, CSP estricta, bloqueo de modo demo en producción y sanitización Excel/JSON); y adaptación real al contexto venezolano (`America/Caracas`, formato `es-VE`, tasa BCV y temas Verde Bosque / Claro Salvia).
    4. **Aprendizajes reales en producción:** lecciones de QA en vivo tras el despliegue (corrección SQL en abonos FIFO, ajuste de capas/portales en modales móviles y flujo limpio de cierre de sesión en pantalla pequeña).
    5. **Cierre y contacto (`id="contacto"`):** reutilizar la misma estructura de contacto de `index.html` (WhatsApp `https://wa.me/584125553491`, bloque `.email-group` con `mailto:Crow4to.dev@gmail.com` + botón `#copy-email`, y GitHub `Crow4to`) y el mismo `<footer>`.
- **En `index.html`:**
  - Añadir únicamente dentro de `.project-card` (al final del caso de estudio de Yogurvo) un enlace claro hacia `proyectos/yogurvo.html` (ej. **Ver caso de estudio completo**), sin alterar clases, IDs, datos de contacto ni scripts existentes.
- **En `css/styles.css`:**
  - Reutilizar al máximo las variables `:root` de `docs/04-DESIGN.md` y las clases ya existentes (`.container`, `.btn`, `.project-card`, `.site-header`, `.contact`, etc.).
  - Agregar únicamente las reglas mínimas mobile-first para el caso de estudio (`.case-meta`, `.case-gallery`, `.case-figure`, `.case-figure img { width: 100%; height: auto; display: block; }`, `.case-grid`/listas técnicas) manteniendo todo `css/styles.css` por debajo de **300 líneas** y sin desbordamiento horizontal en 360 px.
- **En `sitemap.xml`:**
  - Añadir la segunda entrada `<url>` con `<loc>https://portafolio-dev-murex.vercel.app/proyectos/yogurvo.html</loc>` y `<lastmod>2026-12-28</lastmod>`.

## Reglas de ejecución
- Leer primero `AGENTS.md`, `docs/04-DESIGN.md`, `index.html`, `css/styles.css` y `sitemap.xml`, e inspeccionar las dimensiones reales (`width` × `height`) de los 5 archivos en `assets/img/yogurvo/`.
- Si algo resulta ambiguo, preguntar en máximo 3 puntos antes de editar archivos.
- Presentar un plan breve (máximo 5 líneas) antes de aplicar cambios.
- Validar conteo de líneas de los archivos tocados (`<= 300`), sintaxis HTML/XML, coincidencia exacta de rutas `../assets/img/yogurvo/*.webp`, presencia de `width`/`height` reales, ausencia de datos privados prohibidos y `git status`.

## Reporte obligatorio
Al terminar, responder obligatoriamente con dos bloques:
1. **Qué se probó con éxito:** dimensiones reales detectadas por cada `.webp`, conteo de líneas de `proyectos/yogurvo.html`, `index.html` y `css/styles.css`, validación de enlaces/etiquetas SEO, validación XML de `sitemap.xml` y alcance en `git status`.
2. **Qué NO se pudo probar:** renderizado visual real en navegador móvil (`360–398 px`) y escritorio, funcionamiento interactivo en vivo de `#copy-email` y animaciones en `proyectos/yogurvo.html`, y auditoría de Lighthouse sobre la URL de Preview en Vercel.