# Raketech 3D — Monorepo

Monorepo de **Raketech 3D** enfocado en la tienda de **impresiones 3D** y su panel privado de administración, sobre Next.js 16 + React 19 + Tailwind CSS v4 + Firebase + Cloudflare R2.

## Aplicaciones

| Workspace | Puerto | Descripción |
|---|---|---|
| `apps/storefront-physical` | `:3001` | Tienda pública **Raketech 3D** (catálogo, galería, tema claro/oscuro, carrito persistente y checkout por WhatsApp). |
| `apps/admin` | `:3002` | Panel administrativo privado (Firebase Auth multi-admin, CRUD de productos 3D, subida WebP a Cloudflare R2 y tema de la tienda). |
| `packages/ui` | — | Paquete compartido `@raketech/ui` (componentes, hooks `useCart`/`useToast`, editor Tiptap y sanitizador HTML). |

> La tienda digital anterior quedó respaldada en la rama `archive/storefront-digital` para reactivarla en el futuro si se decide sumar la landing de juegos.

---

## Instalación rápida (5 minutos)

### Requisitos previos
- **Node.js `>= 20.18`** (recomendado `22 LTS`)
- **npm `>= 10`**
- **Git**
- *(Opcional, recomendado para agentes IA)* **Python 3** + `graphifyy` para actualizar el grafo del proyecto.

### Pasos

```bash
# 1. Clonar el repositorio
git clone git@github.com:Roiner994/raketech.git
cd raketech

# 2. Instalar dependencias de todo el monorepo
npm install

# 3. Copiar plantillas de variables de entorno y completar valores (pedir a Roiner)
cp apps/storefront-physical/.env.example apps/storefront-physical/.env.local
cp apps/admin/.env.example apps/admin/.env.local

# 4. Levantar las apps en dos terminales
npm run dev:physical   # http://localhost:3001
npm run dev:admin      # http://localhost:3002
```

---

## Comandos principales

```bash
npm run dev:physical   # Tienda 3D en desarrollo (:3001)
npm run dev:admin      # Panel admin en desarrollo (:3002)
npm run check          # Typecheck + ESLint + Tests (semáforo y seguridad)
npm run build          # Build de producción de todos los workspaces
npm run graph:update   # Actualiza el mapa del código con Graphify
```

---

## Guías clave del equipo

- **Punto de entrada para agentes IA:** [AGENTS.md](AGENTS.md) y [CLAUDE.md](CLAUDE.md)
- **Cómo trabajar sin romper nada (Semáforo 🟢/🟡/🔴):** [docs/harness/semaforo.md](docs/harness/semaforo.md) y [docs/harness/zonas.md](docs/harness/zonas.md)
- **Arquitectura, Firestore y alta de cuentas admin:** [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- **Reglas de Performance y Mobile:** [docs/PERFORMANCE_AND_MOBILE.md](docs/PERFORMANCE_AND_MOBILE.md)
- **Base de onboarding lista para Notion:** [docs/ONBOARDING_NOTION.md](docs/ONBOARDING_NOTION.md)
- **Despliegue en Vercel:** [VERCEL_SETUP.md](VERCEL_SETUP.md)
