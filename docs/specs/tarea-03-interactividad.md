# Spec: Tarea 03 — Interactividad y Micro-animaciones Seguras (js/main.js + anime.js)

## Objetivo único
Implementar en `js/main.js` el copiado del correo electrónico con retroalimentación visual de 2 segundos en `#copy-email` y micro-animaciones de entrada controladas con `anime.js` (cargado por CDN en `index.html`), garantizando degradación elegante si `anime.js` no carga o si el usuario prefiere movimiento reducido.

## Archivos permitidos
- Modificar únicamente:
  - `js/main.js`
  - `index.html` (solo agregar la línea `<script src="https://cdn.jsdelivr.net/npm/animejs@3.2.2/lib/anime.min.js" defer></script>` justo antes de `<script src="js/main.js" defer></script>`)

## Restricciones
- **NO tocar** `css/styles.css`, `AGENTS.md` ni ningún archivo en `docs/`.
- **NO modificar** textos, clases ni estructura del `<body>` en `index.html`.
- **NO agregar** más librerías, frameworks ni código JS en línea (`onclick="..."`).
- **Única fuente de verdad del correo:** Leer el correo dinámicamente desde el enlace `a[href^="mailto:"]` dentro de `.email-group` (no escribir `"correo@ejemplo.com"` fijo en `js/main.js`).
- **Copiado robusto (`#copy-email`):**
  - Usar `navigator.clipboard.writeText(...)` dentro de `try / catch`.
  - Si tiene éxito, cambiar el texto del botón a `"¡Correo copiado!"` durante `2000ms` y restaurar el texto original.
  - Si falla o la API no está disponible (ej. permisos restringidos o `file://`), mostrar `"No se pudo copiar"` durante `2000ms` sin lanzar errores sin capturar en consola.
  - Limpiar el temporizador previo con `clearTimeout` para evitar solapamientos si el usuario hace varios clics seguidos.
- **Animaciones seguras con `anime.js`:**
  - Comprobar `typeof anime === 'function'` y `window.matchMedia('(prefers-reduced-motion: reduce)').matches` antes de animar.
  - Animar únicamente `transform` (`translateY`) y `opacity` de forma sutil y rápida (`<= 600ms`) en los elementos de `#inicio` y `.project-card`, sin ocultar contenido por defecto ni bloquear la lectura inicial.
  - Mantener `js/main.js` limpio, modular (funciones pequeñas) y por debajo de 90 líneas (límite de `AGENTS.md`: 300).

## Reglas de ejecución
- Leer primero `AGENTS.md`, `docs/02-TRD.md` e `index.html`.
- Si alguna instrucción resulta ambigua, preguntar en máximo 3 puntos antes de editar archivos.
- Presentar un plan breve (máximo 5 líneas) antes de escribir código.
- Escribir lo mínimo necesario y validar sintaxis JS (ej. `node --check js/main.js` si Node está disponible, o verificación estática) y `git status` para confirmar que solo se tocaron `index.html` y `js/main.js`.

## Reporte obligatorio
Al terminar, responder obligatoriamente con dos bloques:
1. **Qué se probó con éxito:** qué comprobaciones de sintaxis, alcance (`git status`), orden de scripts y manejo de errores realizaste.
2. **Qué NO se pudo probar:** qué pruebas requieren navegador real (clic real en `#copy-email` con pegado en portapapeles, consola en vivo, animación visual y prueba con `prefers-reduced-motion` activo).