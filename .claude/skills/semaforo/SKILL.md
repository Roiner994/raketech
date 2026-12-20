---
name: semaforo
description: Evalúa un pedido en verde, amarillo o rojo de forma ágil según docs/harness/semaforo.md sin frenar el frontend.
---

# Semáforo ágil: evaluar un pedido antes de empezar

**No edites archivos en este paso.** Evalúa rápido y sin burocracia:

1. Revisa `docs/harness/semaforo.md` y consulta `graphify-out/GRAPH_REPORT.md` o `graphify query` si el cambio toca piezas existentes.
2. Clasifica con criterio práctico:
   - **🟢 Verde:** trabajo normal de frontend, estilos, vistas o mejoras puntuales → **se construye directo** con buen código y buena base.
   - **🟡 Amarillo:** es un **módulo grande nuevo** o **modifica/quita algo que ya existe** → pide en palabras simples **qué quiere lograr y por qué** para diseñar bien antes de codear. Si la persona lo tiene claro, **se implementa tranquilo sin molestar a Roiner**.
   - **🔴 Rojo:** el pedido **no tiene sentido o no es viable** técnica/funcionalmente, o toca **seguridad real** (`firestore.rules`, `storage.rules`, auth/admin, API R2, `sanitizeHtml.ts`) → frena y arma `/aviso-roiner`.

## Respuesta breve (español neutro, sin jerga)

```
Color: 🟢 / 🟡 / 🔴 — <motivo en una línea>

Qué implica:
- <resumen simple de qué se construye o qué se ajusta de lo existente>

Para alinearnos antes de construir:   (solo si es 🟡)
- <pregunta corta sobre qué quiere lograr y por qué, o confirmación de qué cambiaría>

Por qué conviene revisar con Roiner:   (solo si es 🔴)
- <motivo de inviabilidad o seguridad crítica>

Siguiente paso: <"lo construyo directo", "confírmame eso y arranco tranquilo", o "armo el /aviso-roiner">
```
