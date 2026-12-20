---
name: tarea-crear
description: Armar tareas nuevas para el board de Notion de Raketech 3D desde lo que la persona cuenta con sus palabras — busca duplicados, investiga el código en solo lectura (Graphify primero), redacta el borrador en lenguaje simple con talla S/M/L y criterios verificables, y crea la tarjeta en Notion tras el ok.
---

# /tarea-crear

Convierte una idea, mejora o bug contado en lenguaje natural en una tarjeta clara y accionable en el **Board de Tareas de Raketech 3D en Notion**.

**No edites archivos de código en este paso.** Solo lectura + borrador + creación en Notion tras confirmación.

## Referencia
Lee `docs/harness/formato-tareas.md` y `docs/harness/semaforo.md`.

- **Board de Notion:** `https://app.notion.com/p/43c877b2c078815a9d80d626440d8e45`
- **Data Source ID:** `collection://43c877b2-c078-812a-b347-000bcb86ebb6`
- **Home del proyecto:** `https://app.notion.com/p/43c877b2c07881998b2df4ba78e837ed`

## Pasos

1. **Escucha la idea tal como la cuente la persona** (puede ser informal o en audio dictado; no le pidas llenar campos).
2. **Busca duplicados** en el Board de Notion de Raketech 3D (si hay conexión activa a Notion) para no repetir tareas abiertas.
3. **Investiga lo mínimo en solo lectura** usando `graphify-out/GRAPH_REPORT.md` o `graphify query` antes de abrir archivos:
   - Verifica si algo de lo pedido **ya existe** en la app.
   - Identifica qué pantallas o componentes se verían involucrados para estimar bien talla y alcance.
4. **Si es un módulo grande `(L)` o cambia/quita algo existente (🟡):** pide en lenguaje simple que aclare **qué quiere lograr y por qué** (solo preguntas de producto, nunca técnicas) y propón dividirlo si conviene.
   - Si algo no es viable o toca seguridad crítica (🔴), avísalo claramente y ofrece `/aviso-roiner`.
5. **Propón el borrador** siguiendo `docs/harness/formato-tareas.md`:
   - Título `(S|M|L) [Área] ...`
   - Objetivo (Como / Quiero / Para)
   - Contexto / Problema
   - 3 a 6 criterios verificables numerados (`RK-N-1`, `RK-N-2`…)
   - Cómo se probará (móvil + escritorio + tema claro/oscuro si aplica)
   - Qué NO se toca
   - Semáforo (`🟢` / `🟡` / `🔴`) + Notas técnicas breves con rutas reales del código
6. **Espera el "ok"** de la persona antes de crear la tarjeta.
7. **Crea la tarjeta en el Board de Notion** (estado `Listo`, con todas las propiedades: Talla, Tipo, Área, Semáforo, Responsable). Si Notion no está conectado en esa sesión, entrega el bloque Markdown listo para pegar 1:1 en Notion.
8. **Devuelve** ID/título + enlace de la tarjeta creada (si fueron varias, una lista corta indicando si alguna se solapa).
