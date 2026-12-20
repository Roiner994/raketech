# Reglas de Performance y Mobile — Raketech 3D

Todo cambio visual o funcional en la tienda 3D (`apps/storefront-physical`) y en `@raketech/ui` debe mantener el sitio rápido en celular y estable en escritorio.

**Principio rector:** cada cambio en mobile debe dejar el escritorio intacto salvo que se pida cambiar ambos.

---

## 1. Performance (Next.js 16 + Core Web Vitals)

1. **Imágenes siempre con `next/image`:**
   - Usa siempre `sizes` precisos para evitar descargar imágenes gigantes en celular.
   - Usa `priority` **solo** en la imagen principal visible sin scroll (Hero). Nunca pongas `priority` en todas las tarjetas del catálogo.
   - El admin ya optimiza fotos a WebP (máx. `1600px`) antes de subir a Cloudflare R2. No subas PNGs pesados directo a `public/` sin optimizar.
2. **Server Components por defecto:**
   - Las páginas o secciones nuevas que no necesiten interactividad (`useState`, `onClick`) deben ser Server Components (sin `'use client'`).
   - Mantén `'use client'` en los componentes hoja interactivos (botones, modales, carrito, filtros).
3. **Cero librerías pesadas sin consultar (🔴 Zona roja):**
   - No instales librerías de animación, UI kits duplicados ni dependencias nuevas en `package.json` sin OK de Roiner.
   - Usa `lucide-react` para íconos (ya instalado) y Tailwind CSS v4 para estilos y transiciones.
4. **Temas claro y oscuro con variables CSS:**
   - Usa siempre tokens CSS (`bg-[var(--bg-primary)]`, `text-[var(--text-primary)]`, `border-[var(--border-subtle)]`, `bg-[var(--bg-card)]`).
   - **Nunca** hardcodees colores oscuros fijos (`bg-[#020617]`, `text-white`) en componentes compartidos si la pantalla soporta tema claro/oscuro.
5. **Seguridad de contenido:**
   - Todo HTML enriquecido (`featuresHtml`) debe pasar por `sanitizeRichHtml()` antes de `dangerouslySetInnerHTML`.

---

## 2. Reglas Mobile-First

1. **Enfoque mobile-first en Tailwind:**
   - Base = móvil (`375px`), luego `sm:` (`640px`), `md:` (`768px`), `lg:` (`1024px`). Evita media queries inversas.
2. **Área táctil mínima de 44px:**
   - Botones, controles de cantidad e íconos interactivos deben medir al menos `44px` de alto en móvil (`min-h-[44px]` o `h-11`).
   - Todo botón con solo ícono debe llevar `aria-label`.
3. **Evitar auto-zoom en iOS:**
   - Inputs y selects nativos deben tener tamaño de fuente `>= 16px` (`text-base`) en móvil para que Safari en iPhone no haga zoom forzado al tocarlos.
4. **Cuidado con `overflow-hidden` y `position: sticky`:**
   - Nunca quites ni agregues `overflow-hidden` en un contenedor padre sin verificar si hay elementos `sticky` (como `StorefrontHeader`) o popovers/modales adentro.
5. **Alturas de pantalla en móvil:**
   - Prefiere `min-h-dvh` o `max-h-[92dvh]` en vez de `100vh` para que la barra del navegador móvil no recorte botones inferiores.
6. **Grillas limpias y nombres largos:**
   - Evita truncar títulos importantes donde el usuario necesita leer el modelo/medida 3D; usa `line-clamp-2` o `break-words`.
   - Verifica siempre en **3 anchos reales**: móvil (`375px`), tablet (`768px`) y escritorio (`1280px+`).

---

## 3. Checklist rápido antes de abrir PR

- [ ] Imágenes usan `next/image` con `sizes` correctos.
- [ ] Probado en tema oscuro **y** tema claro.
- [ ] Probado en móvil (`375px`) y escritorio (`1280px`).
- [ ] Botones táctiles `>= 44px` y botones de solo ícono con `aria-label`.
- [ ] `npm run check` y `npm run build` pasan sin errores.
