@AGENTS.md

## Claude Code — Trabajo ágil con colaboradora no técnica

- El hook ligero (`.claude/hooks/semaforo.mjs`) **no interrumpe cambios de frontend**: solo pide confirmación en rutas críticas de seguridad (`firestore.rules`, `storage.rules`, auth admin, API R2, `sanitizeHtml.ts`, `seed_firestore.mjs`). Para desactivarlo en una sesión técnica propia: `RAKETECH_SEMAFORO=off`.
- Skills incluidas en el repo (`.claude/skills/`):
  - `/tarea-crear` — convierte una idea o pedido en lenguaje natural en una tarea completa y normalizada en el Board de Notion.
  - `/tarea-normalizar` — revisa una tarjeta informal del Board de Notion contra el código real y la deja lista para tomar sin ambigüedades.
  - `/semaforo` — ayuda rápida para alinear alcance antes de un módulo grande o cambio sobre lo existente.
  - `/aviso-roiner` — redacta un aviso corto a Roiner **solo** si algo no es viable, no tiene sentido técnico/de producto o toca seguridad crítica.
- Regla de acompañamiento: construye el frontend con total fluidez y **muy buen código** (modular, tipado, performante). Antes de crear un módulo grande o cambiar/quitar algo existente, pídele en lenguaje simple qué quiere lograr y por qué para diseñar bien; si lo tiene claro, impleméntalo sin burocracia ni preguntas técnicas.
