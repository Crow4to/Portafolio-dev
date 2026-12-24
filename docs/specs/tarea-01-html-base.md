# Spec: Tarea 01 — Estructura semántica base (index.html)

## Objetivo único
Construir únicamente la estructura HTML5 semántica completa del portafolio v1 en `index.html`, cubriendo `<header>`, `<main>` (`#inicio`, `#proyectos` con Yogurvo y `#contacto`) y `<footer>`, sin estilos visuales ni lógica JavaScript activa.

## Archivos permitidos
- Modificar únicamente: `index.html`

## Restricciones
- **NO tocar** `css/styles.css`, `js/main.js`, `AGENTS.md` ni ningún archivo en `docs/`.
- **NO usar** estilos en línea (`style="..."`), etiquetas `<style>`, ni código JavaScript en línea (`onclick="..."`).
- **NO agregar** frameworks, librerías ni CDN de `anime.js` todavía (se incorpora en el Hito 4).
- **NO inventar** proyectos adicionales ni métricas ficticias. Incluir únicamente el caso de estudio real **Yogurvo (v1 -> v2)** (Problema -> Solución -> Resultado) según `docs/01-PRD.md`.
- **NO inventar** datos de contacto reales: usar placeholders claros y explícitos (`https://wa.me/58XXXXXXXXXX`, `correo@ejemplo.com`) y el GitHub real `https://github.com/Crow4to`.
- Cumplir estrictamente: `<html lang="es">`, meta `viewport`, `title` y `description`, un único `<h1>`, `<h2>` por sección, `<h3>` dentro de `<article>`, enlace `<link rel="stylesheet" href="css/styles.css">` en `<head>`, `<script src="js/main.js" defer></script>`, enlaces externos con `target="_blank" rel="noopener noreferrer"`, y un `<button type="button" id="copy-email">` preparado (sin JS aún) para copiar el correo.
- Mantener el archivo en menos de 150 líneas, limpio y con clases/IDs semánticos sencillos.

## Reglas de ejecución
- Leer primero `AGENTS.md`, `docs/01-PRD.md`, `docs/02-TRD.md` y `docs/04-DESIGN.md`.
- Si alguna instrucción resulta ambigua, preguntar en máximo 3 puntos antes de editar `index.html`.
- Presentar un plan breve (máximo 5 líneas) antes de modificar el archivo.
- Escribir lo mínimo necesario y validar que el documento no tenga etiquetas sin cerrar, errores de sintaxis HTML ni errores al abrirlo en navegador.

## Reporte obligatorio
Al terminar, responder obligatoriamente con dos bloques:
1. **Qué se probó con éxito:** qué elementos de la estructura, enlaces y validaciones comprobaste realmente.
2. **Qué NO se pudo probar:** qué aspectos quedan pendientes de verificación manual en navegador o corresponden a hitos futuros (ej. estilos, móvil real o copiado al portapapeles).