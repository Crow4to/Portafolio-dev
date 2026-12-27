# Spec: Tarea 02 — Estilos Mobile-First y Sistema Visual (css/styles.css)

## Objetivo único
Construir la hoja de estilos completa en `css/styles.css` aplicando la identidad visual oscura y verde de `docs/04-DESIGN.md` con enfoque *mobile-first* sobre la estructura existente de `index.html`.

## Archivos permitidos
- Modificar únicamente: `css/styles.css`

## Restricciones
- **NO tocar** `index.html`, `js/main.js`, `AGENTS.md` ni ningún archivo en `docs/`.
- **NO agregar** frameworks CSS, preprocesadores ni enlaces externos de fuentes (usar pila de fuentes del sistema sans-serif limpia y monospace del sistema para `.mono` y etiquetas técnicas).
- **Colores obligatorios solo en `:root`:** Declarar todos los códigos hexadecimales únicamente en `:root` (`--bg-main: #0B0F0D`, `--bg-surface: #131A16`, `--border-subtle: #1F2A24`, `--brand-green: #22C55E`, `--brand-green-hover: #16A34A`, `--accent-blue: #38BDF8`, `--text-primary: #F8FAFC`, `--text-secondary: #CBD5E1`, `--signal-yellow: #FACC15`) y referenciarlos siempre con `var(...)`.
- **Respetar las clases reales de `index.html`:** Estilizar únicamente selectores que existen en el HTML (`.site-header`, `.container`, `.header-inner`, `.brand`, `.nav-list`, `.hero`, `.eyebrow`, `.hero-copy`, `.hero-actions`, `.btn`, `.btn-primary`, `.btn-secondary`, `.projects`, `.project-list`, `.project-card`, `.project-header`, `.project-tag`, `.case-study`, `.contact`, `.contact-copy`, `.contact-actions`, `.email-group`, `.contact-link`, `#copy-email`, `.site-footer`, `.footer-signature`, `.mono`).
- **Base Mobile-First y accesibilidad:**
  - Incluir `box-sizing: border-box` global y evitar desbordamiento horizontal en pantallas desde `320px`.
  - Flujo en una columna por defecto con márgenes laterales de `16px` a `20px` y contenedor centrado con `max-width` cómodo en escritorio (ej. `960px`).
  - Zonas táctiles de mínimo `44px` de alto en `.btn`, enlaces de `.nav-list` y `.contact-link`.
  - Jerarquía visual fiel: fondo `#0B0F0D`, tarjetas `#131A16` con borde sutil, `.btn-primary` en `--brand-green` con texto oscuro de alto contraste, enlaces técnicos (`.contact-link`) en `--accent-blue`, y micro-señal `--signal-yellow` (<5%, ej. en `.eyebrow` o un pequeño punto indicador con `::before`).
  - Incluir estados `:hover` y `:focus-visible` claros para navegación por teclado, y `scroll-behavior: smooth` desactivado bajo `@media (prefers-reduced-motion: reduce)`.
  - Escalar a tablet/escritorio con `@media (min-width: 768px)` (botones en fila, mejor respiro vertical y cabecera alineada).
- Mantener el archivo por debajo de 260 líneas (límite máximo de `AGENTS.md`: 300).

## Reglas de ejecución
- Leer primero `AGENTS.md`, `docs/04-DESIGN.md` e `index.html`.
- Si algo resulta ambiguo, preguntar en máximo 3 puntos antes de editar `css/styles.css`.
- Presentar un plan breve (máximo 5 líneas) antes de escribir código.
- Escribir lo mínimo necesario y verificar que no haya errores de sintaxis CSS ni archivos extra modificados (`git status`).

## Reporte obligatorio
Al terminar, responder obligatoriamente con dos bloques:
1. **Qué se probó con éxito:** qué reglas, variables, selectores y comprobaciones de sintaxis/alcance verificaste.
2. **Qué NO se pudo probar:** qué aspectos requieren inspección visual real en navegador (móvil `360px–390px`, escritorio `1280px+`, contraste percibido o estados táctiles reales).