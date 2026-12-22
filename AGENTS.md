# AGENTS.md - Reglas del Repositorio

## Stack y Alcance
- Proyecto web nativo: HTML5 semántico, CSS3 (mobile-first), JavaScript ES6+ y anime.js.
- No agregar frameworks, librerías ni dependencias externas sin aprobación explícita.

## Las 4 Reglas Obligatorias
1. **Pregunta antes de adivinar:** Si una instrucción es ambigua, pregunta en máximo 3 puntos antes de editar archivos.
2. **Lo mínimo necesario:** Escribe la solución más simple y limpia que resuelva la tarea actual.
3. **Alcance cerrado:** Toca únicamente los archivos listados en la spec o aprobados en el mini-plan.
4. **Prueba y reporta límites:** Verifica que no haya errores de consola ni roturas en vista móvil/escritorio y declara explícitamente qué probaste y qué NO pudiste probar.

## Estándares Técnicos
- Máximo 300 líneas por archivo.
- Leer `docs/04-DESIGN.md` antes de crear o modificar estilos o vistas.
- Animaciones con `anime.js` deben animar preferiblemente `transform` y `opacity`, y respetar `prefers-reduced-motion`.
- Nunca guardar secretos, tokens ni llaves privadas en el código del cliente.

## Flujo de Trabajo
- Antes de escribir código, presenta un plan de máximo 5 líneas indicando qué archivos crearás o modificarás.