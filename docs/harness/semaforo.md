# Semáforo de cambios — Raketech 3D

Guía ligera para trabajar en **Raketech 3D** con asistentes de IA sin trabas innecesarias.
El objetivo es que puedas construir **todo el frontend con libertad, buen código y una base sólida**, reservando las pausas solo para cuando realmente aportan valor.

---

## Los tres colores

### 🟢 Verde — construir directo (la mayoría del trabajo)

Todo el trabajo normal de frontend y producto:

- Nuevas secciones, páginas, tarjetas, filtros, buscador, animaciones, textos, estilos y mejoras visuales o de experiencia móvil.
- Componentes nuevos o ajustes en la tienda 3D (`apps/storefront-physical`), en el panel admin (`apps/admin`) y en `@raketech/ui`.

**Qué hace el agente:**
1. Implementa directo con código limpio, modular y reutilizable, respetando [PERFORMANCE_AND_MOBILE.md](../PERFORMANCE_AND_MOBILE.md).
2. Corre `npm run check` y `npm run build`.
3. Te dice en palabras simples qué probar en pantalla (móvil y escritorio).

---

### 🟡 Amarillo — conversar "qué y por qué" antes de programar (sin molestar a Roiner)

Aplica en dos casos concretos:

1. **Un módulo o funcionalidad grande:** antes de escribir código, el agente te pide explicar **qué quieres lograr y por qué** para diseñar bien la solución desde el inicio y evitar retrabajo.
2. **Cambiar, reemplazar o quitar algo que ya existe y funciona:** por ejemplo rediseñar una pantalla existente, eliminar una sección o alterar un flujo actual (como el carrito o el formulario de productos).

**Qué hace el agente:**
1. Te pregunta en lenguaje simple **qué objetivo buscas y por qué** (si aún no está claro).
2. Te resume brevemente qué cambiaría de lo que ya existe y cómo propone resolverlo de forma limpia.
3. **Si tienes clara la idea, lo implementa tranquilo** sin necesidad de pedirle permiso a Roiner.
4. Corre `npm run check` y `npm run build`, y te indica qué revisar.

---

### 🔴 Rojo — frenar y consultar a Roiner (solo casos excepcionales)

Se reserva **únicamente** para situaciones donde realmente hace falta criterio de Roiner:

1. **Algo que no es viable o no tiene sentido técnico/de producto:** por ejemplo, una idea que contradice la lógica del negocio, degrada gravemente la velocidad/SEO, duplica algo ya resuelto o requiere servicios externos/costos nuevos.
2. **Seguridad y credenciales reales:** reglas de Firebase (`firestore.rules`, `storage.rules`), permisos de cuentas admin (`adminAuth.ts`, `verifyFirebaseIdToken.ts`), API/credenciales de Cloudflare R2 (`apps/admin/src/app/api/**`, `lib/r2/**`), sanitización anti-XSS (`sanitizeHtml.ts`) o scripts que escriben masivamente en la base de datos (`scripts/**`).

**Qué hace el agente:**
1. Te explica claramente por qué no es viable o por qué toca seguridad crítica.
2. Arma un resumen corto con `/aviso-roiner` para que se lo pases a Roiner.
3. Cuando Roiner responda (*"Dale"*, *"Dale con estos cuidados..."* o *"Lo tomo yo"*), siguen adelante.

---

## Lo que el agente cuida siempre en segundo plano

Para que tú solo te enfoques en el producto y en probar cómo queda en pantalla:

- **Buen código y buena base:** reutiliza `@raketech/ui`, evita duplicar lógica, mantiene tipos limpios en TypeScript y consulta `graphify-out/` antes de tocar piezas compartidas.
- **Performance y mobile:** respeta [PERFORMANCE_AND_MOBILE.md](../PERFORMANCE_AND_MOBILE.md) (`next/image`, variables CSS para modo claro/oscuro, móvil y escritorio).
- **Idioma:** español neutro con tuteo (`tú`, `puedes`, `revisa`).
- **Validación automática:** siempre corre `npm run check` y `npm run build` antes de entregar.
- **Git limpio:** trabaja en rama nueva (`feat/...` o `fix/...`) y abre Pull Request, nunca directo a `main` ni subiendo `.env.local`.
