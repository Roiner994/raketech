---
name: aviso-roiner
description: Arma un aviso breve para Roiner únicamente cuando un pedido no es viable, no tiene sentido técnico/de producto o toca seguridad crítica.
---

# Aviso para Roiner

Úsalo **solo** en casos 🔴 reales: algo que no es viable, no tiene sentido para el producto o toca seguridad crítica (Firebase rules, permisos admin, credenciales R2, sanitización). **No lo uses para cambios normales de frontend ni módulos grandes que ya están claros.**

**No edites archivos mientras armas el aviso.**

## Formato

```
🔴 Aviso para Roiner — <título corto>

Qué se quiere hacer: <qué pidió la persona y para qué>

Por qué se consulta: <por qué no es viable / qué duda de fondo hay / qué pieza de seguridad toca>

Impacto / riesgos:
- <qué podría romperse o qué alternativa tiene más sentido>

Alternativa sugerida:
- <propuesta práctica y eficiente>

¿Cómo seguimos? ("dale", "hazlo con esta alternativa", "lo veo yo").
```

Indica a la persona: *"Pásale este resumen a Roiner para que te dé una respuesta rápida y seguimos."*
