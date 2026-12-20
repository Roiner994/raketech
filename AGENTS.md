<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AGENTS.md — Raketech 3D Monorepo

Punto de entrada obligatorio para cualquier agente de IA (Antigravity, Claude Code, Codex, Cursor) o desarrollador trabajando en este repositorio.

---

## 1. Contexto del proyecto

**Raketech 3D** es un monorepo enfocado en la tienda de **impresiones 3D** y su panel de administración privado:

| Carpeta | Qué es | Puerto local |
|---|---|---|
| `apps/storefront-physical/` | Tienda pública de Impresiones 3D (Next.js 16 + Tailwind v4 + Firestore + checkout WhatsApp) | `:3001` |
| `apps/admin/` | Panel privado (Firebase Auth + CRUD Firestore + subida WebP a Cloudflare R2) | `:3002` |
| `packages/ui/` | Librería compartida `@raketech/ui` (componentes, hooks, tokens, sanitizador HTML) | — |

La tienda digital anterior está archivada en la rama `archive/storefront-digital`. **No reintroducir** rutas ni componentes de juegos digitales sin instrucción explícita de Roiner.

---

## 2. Reglas de trabajo y calidad

1. **Idioma:** español neutro estricto con **tuteo** (`tú`, `puedes`, `revisa`) en respuestas, textos de pantalla, documentación y mensajes de error. Cero voseo.
2. **Semáforo ligero (autonomía real en frontend, ver [`docs/harness/semaforo.md`](docs/harness/semaforo.md)):**
   - **🟢 Verde (autonomía total):** todo el frontend, pantallas, componentes, estilos y mejoras puntuales. No frenar el trabajo; construir con buen código, arquitectura limpia y componentes reutilizables.
   - **🟡 Amarillo (conversar "qué y por qué" — sin molestar a Roiner):** cuando sea un **módulo grande nuevo** o implique **modificar/quitar algo que ya existe**. Antes de programar, pedir a la persona que explique qué quiere lograr y por qué para diseñar una solución eficiente; si lo tiene claro, implementar tranquilo.
   - **🔴 Rojo (consultar a Roiner con `/aviso-roiner`):** solo cuando un pedido **no sea viable o no tenga sentido** técnico/de producto, o toque **seguridad crítica real** (`firestore.rules`, `storage.rules`, `adminAuth.ts`, `verifyFirebaseIdToken.ts`, API/credenciales R2, `sanitizeHtml.ts`, `scripts/seed_firestore.mjs`).
3. **Tareas normalizadas en Notion (`/tarea-crear` y `/tarea-normalizar`):** el tablero de tareas vive en Notion. Usa [`docs/harness/formato-tareas.md`](docs/harness/formato-tareas.md) y las skills `/tarea-crear` y `/tarea-normalizar` para que cada tarjeta tenga talla (`S`/`M`/`L`), objetivo claro, criterios verificables y rutas reales antes de tomarla.
4. **Graphify primero:** antes de recorrer archivos a ciegas, consulta el mapa en `graphify-out/`:
   - Lee `graphify-out/GRAPH_REPORT.md` para contexto general.
   - Usa `graphify query "<pregunta>"`, `graphify path "<A>" "<B>"` o `graphify explain "<concepto>"` para revisar dependencias entre módulos.
   - Después de cambios de código importantes, corre `npm run graph:update` (solo AST, sin costo de LLM).
4. **Buen código, Performance y Mobile:** lee [`docs/PERFORMANCE_AND_MOBILE.md`](docs/PERFORMANCE_AND_MOBILE.md) antes de construir o ajustar vistas. Reutiliza `@raketech/ui`, usa `next/image` con `sizes` correctos, respeta variables CSS de temas claro/oscuro y mantén las dependencias livianas.
5. **Ramas y PRs:** nunca hagas commits ni push directos a `main`. Crea siempre una rama nueva (`feat/...` o `fix/...`) y abre Pull Request usando `.github/pull_request_template.md`.
6. **Secretos:** nunca subas `.env.local`, claves de R2 ni contraseñas al repo, PRs ni chat. Usa siempre `.env.example` como plantilla.
7. **Chequeos antes de dar algo por terminado:**
   ```bash
   npm run check   # typecheck + lint + tests (semáforo y seguridad)
   npm run build   # build de producción de todos los workspaces
   ```

---

## 3. Comandos principales (desde la raíz)

```bash
npm install            # Instala dependencias de todo el monorepo
npm run dev:physical   # Tienda 3D en http://localhost:3001
npm run dev:admin      # Panel Admin en http://localhost:3002
npm run check          # Typecheck + ESLint + Tests
npm run build          # Build de producción de @raketech/ui, admin y storefront-physical
npm run graph:update   # Actualiza el grafo de código con Graphify
```

---

## 4. Documentación de referencia

- Arquitectura, Firestore y cuentas admin: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- Formato y normalización de tareas en Notion: [`docs/harness/formato-tareas.md`](docs/harness/formato-tareas.md)
- Semáforo ágil y mapa de zonas: [`docs/harness/semaforo.md`](docs/harness/semaforo.md) y [`docs/harness/zonas.md`](docs/harness/zonas.md)
- Reglas de performance y mobile: [`docs/PERFORMANCE_AND_MOBILE.md`](docs/PERFORMANCE_AND_MOBILE.md)
- Guía de onboarding (lista para Notion): [`docs/ONBOARDING_NOTION.md`](docs/ONBOARDING_NOTION.md)
- Configuración de Vercel: [`VERCEL_SETUP.md`](VERCEL_SETUP.md)
