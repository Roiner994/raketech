<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AGENTS.md — `apps/admin`

Lee primero el [`AGENTS.md`](../../AGENTS.md) de la raíz y [`docs/harness/semaforo.md`](../../docs/harness/semaforo.md).

- Panel administrativo privado enfocado en **Impresiones 3D** (`/dashboard/physical`, `/dashboard/products/physical/*`, `/dashboard/settings`).
- **Frontend del dashboard libre para iterar** con buen código y buena base.
- **Seguridad crítica (🔴 consultar a Roiner):** `src/lib/adminAuth.ts`, `src/lib/verifyFirebaseIdToken.ts`, `src/app/api/uploads/**`, `src/lib/r2/**`.
- Las credenciales de Cloudflare R2 y `ADMIN_EMAILS` son **solo de servidor** (nunca usar prefijo `NEXT_PUBLIC_` para secretos).
- Corre desde la raíz: `npm run check && npm run build`.
