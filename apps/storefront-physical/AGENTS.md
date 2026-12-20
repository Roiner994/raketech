<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AGENTS.md — `apps/storefront-physical`

Lee primero el [`AGENTS.md`](../../AGENTS.md) de la raíz, [`docs/harness/semaforo.md`](../../docs/harness/semaforo.md) y [`docs/PERFORMANCE_AND_MOBILE.md`](../../docs/PERFORMANCE_AND_MOBILE.md).

- Tienda pública **Raketech 3D** (puerto `:3001`).
- Toda configuración de marca y WhatsApp vive en `src/lib/storeConfig.ts` (nunca hardcodear números de WhatsApp en páginas).
- Todo `featuresHtml` debe pasar por `sanitizeRichHtml()` de `@raketech/ui`.
- Respeta siempre variables CSS (`var(--bg-primary)`, `var(--text-primary)`, etc.) para que tema claro y oscuro funcionen igual de bien.
- Corre desde la raíz: `npm run check && npm run build`.
