# Mapa de zonas — Raketech 3D

Este mapa define qué rutas dispara el hook automático ([zonas.json](zonas.json)). El frontend queda **libre de bloqueos** para trabajar con fluidez.

---

## 🟢 Verde (sin interrupciones — autonomía total)

- Toda la tienda 3D (`apps/storefront-physical/src/**`).
- Todas las vistas y componentes del panel admin (`apps/admin/src/app/dashboard/**`, `apps/admin/src/components/**`).
- Todos los componentes y hooks de `@raketech/ui` (`packages/ui/src/components/**`, `packages/ui/src/hooks/**`).

> Recuerda: incluso en estas carpetas, si vas a construir un **módulo grande** o **cambiar/quitar algo que ya existe**, aplica 🟡 conversando primero el **qué y por qué** antes de programar (ver [semaforo.md](semaforo.md)).

---

## 🟡 Amarillo (recordatorio suave, sin bloqueo)

| Zona | Rutas | Motivo |
|---|---|---|
| Dependencias y configuración Next.js | `package.json`, `apps/*/package.json`, `packages/*/package.json`, `apps/*/next.config.ts` | Mantener el proyecto liviano y cuidar la velocidad (performance) al sumar paquetes o tocar el build. |

---

## 🔴 Rojo (consultar a Roiner solo en seguridad real o inviabilidad)

| Zona | Rutas | Motivo |
|---|---|---|
| Reglas de seguridad Firebase | `firestore.rules`, `storage.rules` | Controlan lectura y escritura pública/privada en la base de datos. |
| Permisos y validación de admin | `apps/admin/src/lib/adminAuth.ts`, `apps/admin/src/lib/verifyFirebaseIdToken.ts` | Definen qué cuentas pueden autenticar y operar en el panel. |
| API y credenciales Cloudflare R2 | `apps/admin/src/app/api/**`, `apps/admin/src/lib/r2/**` | Manejan validación binaria de archivos y claves privadas de almacenamiento. |
| Sanitización anti-XSS | `packages/ui/src/lib/sanitizeHtml.ts` | Evita inyección de scripts en descripciones enriquecidas. |
| Scripts de escritura en Firestore | `scripts/seed_firestore.mjs` | Puede crear o sobrescribir datos directamente en la base de datos. |

También se marca 🔴 cualquier pedido que **no sea viable o no tenga sentido** técnica o funcionalmente, aunque no toque estos archivos.
