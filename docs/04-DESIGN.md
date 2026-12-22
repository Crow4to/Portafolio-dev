# 04-DESIGN — Identidad Visual y Colorimetría (v1.0)

## 1. Identidad de Marca
- **Nombre principal:** Beck (cercano y claro para clientes locales).
- **Firma de desarrollador:** Crow4to (sello técnico para cierre y GitHub).
- **Modo único v1:** Fondo oscuro fijo (sin selector claro/oscuro).

## 2. Sistema de Colores y Variables CSS (`:root`)
Todo color se declara una sola vez en `:root` dentro de `css/styles.css`:
- `--bg-main: #0B0F0D;` (fondo principal)
- `--bg-surface: #131A16;` (tarjetas y superficies)
- `--border-subtle: #1F2A24;` (bordes suaves)
- `--brand-green: #22C55E;` / `--brand-green-hover: #16A34A;` (protagonista y CTA de WhatsApp)
- `--accent-blue: #38BDF8;` (enlaces técnicos: correo, GitHub, etiquetas)
- `--text-primary: #F8FAFC;` (títulos) / `--text-secondary: #CBD5E1;` (párrafos)
- `--signal-yellow: #FACC15;` (micro-señal puntual, <5% de la pantalla)

## 3. Reglas Mobile-First y Tipografía
- **Tipografía:** Sans-serif limpia para lectura general + monoespaciada solo para la firma `Crow4to` y etiquetas técnicas.
- **Zonas táctiles:** Mínimo `44px` de alto en botones y enlaces tocables.
- **Layout base:** Una sola columna en móvil con márgenes laterales de `16px` a `20px`.