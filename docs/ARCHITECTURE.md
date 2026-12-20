# Arquitectura del Monorepo — Raketech 3D

## Estructura actual

```text
raketech/
├── apps/
│   ├── storefront-physical/   # Tienda pública de Impresiones 3D (puerto :3001)
│   └── admin/                 # Panel administrativo privado (puerto :3002)
├── packages/
│   └── ui/                    # Librería compartida @raketech/ui
├── docs/
│   ├── ARCHITECTURE.md        # Este documento
│   ├── PERFORMANCE_AND_MOBILE.md
│   ├── ONBOARDING_NOTION.md   # Base de onboarding lista para Notion
│   └── harness/               # Semáforo de cambios (🟢 / 🟡 / 🔴) y mapa de zonas
├── scripts/
│   ├── seed_firestore.mjs     # Seed seguro (emulador o con ALLOW_PROD_SEED=true)
│   └── tests/                 # Tests automatizados de seguridad y utilidades
├── .claude/                   # Hook del semáforo y skills para Claude Code
├── .agents/                   # Skills locales para Antigravity / Codex / agentes
├── .cursor/rules/             # Reglas de Cursor (Graphify + Semáforo)
├── .github/                   # CI en GitHub Actions + plantilla de PR
├── graphify-out/              # Mapa de conocimiento del código (Graphify)
├── firestore.rules            # Reglas de seguridad Firestore
└── storage.rules              # Firebase Storage bloqueado (imágenes viven en R2)
```

> **Nota sobre la tienda digital (`storefront-digital`):** se archivó de forma segura en la rama Git `archive/storefront-digital` para enfocar el desarrollo en Impresiones 3D. El monorepo se conserva listo para reincorporar la landing digital en `apps/` más adelante sin reestructurar nada.

---

## Stack tecnológico

- **Framework:** Next.js `16.5.3` (App Router + Turbopack) + React `19.2.4` + TypeScript `strict`.
- **Estilos:** Tailwind CSS v4 + `@tailwindcss/typography` + variables CSS para temas `dark` / `light`.
- **Base de datos y Auth:** Firebase (Firestore + Firebase Authentication Email/Password).
- **Almacenamiento de imágenes:** Cloudflare R2 vía SDK S3 (`@aws-sdk/client-s3`) detrás de `apps/admin/src/app/api/uploads/product-image/route.ts`.
- **Editor de contenido:** Tiptap (`RichTextEditor`) + sanitización estricta con `sanitize-html`.
- **Checkout:** Carrito persistente en `localStorage` (`useCart`) con envío de pedido armado por WhatsApp.
- **Deploy:** 2 proyectos independientes en Vercel (`apps/storefront-physical` y `apps/admin`).

---

## Esquema de Firestore

### Colección `products`
| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `title` | `string` | Sí | Nombre del producto (1–200 caracteres). |
| `price` | `number` | Sí | Precio en USD (`>= 0`). |
| `type` | `'physical' \| 'digital'` | Sí | Enfoque actual: `'physical'`. |
| `description` | `string` | No | Descripción corta para tarjeta y modal. |
| `category` | `string` | No | Categoría (ej. `Soportes Consola`, `Desktop`). |
| `material` | `string` | No | Material 3D (ej. `PLA+`, `PETG`, `Resina`). |
| `stock` | `number` | No | Cantidad en inventario (`>= 0`). |
| `featured` | `boolean` | No | Si aparece en "Selección Destacada". |
| `imageUrl` | `string` | No | URL pública principal (Cloudflare R2). |
| `gallery` | `string[]` | No | Lista de URLs de la galería. |
| `featuresHtml` | `string` | No | HTML enriquecido (siempre sanitizado al renderizar). |

### Colección `storefrontSettings`
- Documento `physical`: `{ theme: 'dark' | 'light', updatedAt: Timestamp }`.

---

## Flujo de subida de imágenes (Cloudflare R2)

1. En `apps/admin`, `ProductFormModal` redimensiona cada foto a máximo `1600px` y la convierte a **WebP** en el navegador.
2. Envía el archivo a `POST /api/uploads/product-image` con el header `Authorization: Bearer <Firebase ID Token>`.
3. El endpoint verifica:
   - Que el token de Firebase sea válido (`verifyFirebaseIdToken`).
   - Que el correo autenticado esté en `ADMIN_EMAILS` (`adminAuth.ts`).
   - Que el archivo no supere 8 MB, tenga MIME permitido y **firma binaria real (magic bytes)** de WebP, JPEG, PNG o AVIF (`imageValidation.ts`).
4. Sube el archivo a Cloudflare R2 usando `R2_KEY_PREFIX` (usa `dev` en local para no mezclar archivos de prueba con producción) y devuelve la URL pública.

---

## Cómo habilitar una nueva cuenta de administradora (colaboradora)

Para que la nueva colaboradora tenga su propia cuenta de acceso al panel sin compartir tu contraseña:

1. **Firebase Console → Authentication → Users:** crear usuario con su correo y contraseña.
2. **[firestore.rules](../firestore.rules):** agregar su correo en el array de `isAdmin()` y desplegar reglas (`firebase deploy --only firestore:rules`).
3. **Variables de entorno de `apps/admin`** (en local `.env.local` y en Vercel):
   ```env
   ADMIN_EMAILS=admiraketech@gmail.com,nuevo-correo@ejemplo.com
   NEXT_PUBLIC_ADMIN_EMAILS=admiraketech@gmail.com,nuevo-correo@ejemplo.com
   ```
4. **Prefijo R2 en local:** en el `.env.local` de su computadora dejar `R2_KEY_PREFIX=dev` para que las fotos de prueba no se mezclen con producción.
