# Vercel Setup — Raketech 3D

Este monorepo se despliega como **2 proyectos independientes en Vercel** (enfoque actual: Impresiones 3D).

## Proyectos

| Proyecto en Vercel | Root Directory | Rama de producción |
|---|---|---|
| `raketech-storefront-physical` | `apps/storefront-physical` | `main` |
| `raketech-admin` | `apps/admin` | `main` |

## Variables de entorno

### En `apps/storefront-physical`
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_WHATSAPP_NUMBER` (ej. `584227180378`)
- `NEXT_PUBLIC_STORE_NAME` (ej. `Raketech 3D`)

### En `apps/admin`
Todas las `NEXT_PUBLIC_FIREBASE_*` anteriores, más:
- `ADMIN_EMAILS` — lista separada por comas de correos autorizados para subir imágenes (debe coincidir con `firestore.rules`)
- `NEXT_PUBLIC_ADMIN_EMAILS` — misma lista para validación de sesión en cliente
- `NEXT_PUBLIC_PHYSICAL_STOREFRONT_URL` — URL pública de la tienda 3D
- `R2_ACCOUNT_ID`
- `R2_ACCESS_KEY_ID`
- `R2_SECRET_ACCESS_KEY`
- `R2_BUCKET_NAME`
- `R2_PUBLIC_BASE_URL`
- `R2_KEY_PREFIX` (vacío o `prod` en producción; `dev` en previews/local)

## Notas

- El monorepo usa npm workspaces y transpila `@raketech/ui` automáticamente vía `transpilePackages`.
- No hace falta `vercel.json` adicional.
- Si se modifican reglas en `firestore.rules` o `storage.rules`, desplegarlas con:
  ```bash
  firebase deploy --only firestore:rules,storage
  ```
