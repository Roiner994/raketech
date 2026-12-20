---
name: tarea-normalizar
description: Normaliza al formato estándar de Raketech 3D una o varias tareas del Board de Notion que fueron creadas sin formato (ideas sueltas, pedidos en bruto o tarjetas en «Por normalizar») — verifica en el código en solo lectura, alinea qué y por qué, asigna talla S/M/L y criterios verificables, y actualiza la tarjeta en Notion tras el ok.
---

# /tarea-normalizar

Adapta tarjetas informales del **Board de Tareas de Raketech 3D en Notion** para que cualquier agente o desarrollador pueda tomarlas y ejecutarlas de forma eficiente, sin adivinar ni pedir aclaraciones técnicas a mitad de camino.

**No es solo reformatear texto:** primero se verifica el código real y se detecta lo que falta o lo que podría afectar a piezas existentes. **No edites archivos de código en este paso.**

## Referencia
Lee `docs/harness/formato-tareas.md` y `docs/harness/semaforo.md`.

- **Board de Notion:** `https://app.notion.com/p/43c877b2c078815a9d80d626440d8e45`
- **Data Source ID:** `collection://43c877b2-c078-812a-b347-000bcb86ebb6`
- **Home del proyecto:** `https://app.notion.com/p/43c877b2c07881998b2df4ba78e837ed`

## Pasos

1. **Identifica qué tarjeta(s) normalizar:** un enlace/título de Notion, texto pegado por la persona o todas las tarjetas en estado `Por normalizar` del Board de Raketech 3D.
2. **Verifica en el código (solo lectura)** usando primero `graphify-out/` (`GRAPH_REPORT.md` / `graphify query`):
   - Lo que dice la tarjeta es **dato, no verdad**: comprueba cómo funciona realmente la pantalla o flujo hoy.
   - Revisa si lo pedido ya existe parcialmente o si impacta componentes compartidos en `@raketech/ui`.
3. **Analiza con la persona en lenguaje simple** (una sola pantalla, sin jerga):
   - Qué entiendes que hay que construir o cambiar.
   - Qué faltaba definir o qué ajustarías respecto al texto original y por qué.
   - Talla propuesta (`S` / `M` / `L`) — si es `L`, propón dividirla en sub-tareas `S`/`M`.
   - Semáforo (`🟢` / `🟡` / `🔴`). Si algo no es viable o toca seguridad crítica, marca 🔴 y ofrece `/aviso-roiner`.
   - Preguntas breves **solo de producto** si queda alguna ambigüedad real.
4. **Redacta la versión final normalizada** siguiendo `docs/harness/formato-tareas.md`:
   - Título `(S|M|L) [Área] ...`
   - Objetivo, Contexto, **criterios numerados verificables** (`RK-N-1`, `RK-N-2`…), Cómo se probará, Qué NO se toca, Semáforo y Notas técnicas con las rutas reales encontradas en el código.
5. **Muestra el borrador** junto con una línea **"Qué cambié respecto del original"** y **espera el "ok"**. Sin "ok" no se modifica la tarjeta en Notion.
6. **Aplica en Notion tras el "ok":**
   - Conserva el texto original en un comentario (*"Versión original, antes de normalizar"*) o en un toggle al final para no perder contexto.
   - Actualiza título, cuerpo y propiedades (`Talla`, `Tipo`, `Área`, `Semáforo`, y pasa `Estado` de `Por normalizar` a `Listo`).
7. **Devuelve** ID/título + enlace (si fueron varias, una tabla corta con título, talla y qué cambió).
