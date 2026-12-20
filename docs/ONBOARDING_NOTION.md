# Raketech 3D — Base de Onboarding y Trabajo

> **Bienvenida al proyecto Raketech 3D.** Esta guía tiene todo lo necesario para instalar el proyecto en tu computadora, trabajar con tu asistente de IA sin complicaciones y mantener la tienda rápida, segura y ordenada mientras Roiner supervisa los cambios.

---

## 1. ¿Qué es Raketech 3D?

Es una plataforma compuesta por **2 aplicaciones** en un solo repositorio (monorepo):

| App | Qué hace | Dirección local |
|---|---|---|
| **Tienda 3D** (`apps/storefront-physical`) | La tienda pública donde los clientes ven los productos 3D, arman su carrito y envían su pedido por WhatsApp. | `http://localhost:3001` |
| **Panel Admin** (`apps/admin`) | Panel privado para iniciar sesión, cargar/editar productos 3D, subir fotos (se optimizan automáticamente a WebP) y cambiar el tema claro/oscuro de la tienda. | `http://localhost:3002` |
| **Librería UI** (`packages/ui`) | Piezas visuales compartidas (botones, carrito, tarjetas, editor de producto). | Se usa automáticamente en las 2 apps |

---

## 2. Requisitos previos (instalar una sola vez)

Antes de empezar, instala estas herramientas gratuitas:

1. **Git** — para descargar el código y guardar cambios (`https://git-scm.com`).
2. **Node.js 22 LTS** — motor necesario para ejecutar el proyecto (`https://nodejs.org`, elige la versión **LTS**).
3. **Editor con IA** — Cursor, Antigravity o Claude Code (el que acuerdes con Roiner).
4. **Acceso al repositorio GitHub** — pide a Roiner que te agregue como colaboradora en `Roiner994/raketech`.
5. *(Opcional, recomendado)* **Graphify** — permite que tu asistente de IA entienda el proyecto en segundos sin gastar tiempo buscando archivos:
   ```bash
   pip3 install graphifyy
   ```

---

## 3. Instalación paso a paso (primer día)

> **Tip:** si usas un asistente de IA (Cursor / Claude Code / Antigravity), puedes abrir la carpeta del proyecto en la raíz (`raketech/`) y pedirle que corra estos pasos por ti.

### Paso 1 — Descargar el proyecto
```bash
git clone git@github.com:Roiner994/raketech.git
cd raketech
```

### Paso 2 — Instalar dependencias
```bash
npm install
```

### Paso 3 — Configurar las variables de entorno (pedir a Roiner por canal privado)
Crea tus archivos locales copiando las plantillas:
```bash
cp apps/storefront-physical/.env.example apps/storefront-physical/.env.local
cp apps/admin/.env.example apps/admin/.env.local
```
Pega en ambos archivos los valores que te comparta Roiner:
- En `apps/storefront-physical/.env.local`: claves públicas de Firebase + `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- En `apps/admin/.env.local`: claves de Firebase + tu correo en `ADMIN_EMAILS` / `NEXT_PUBLIC_ADMIN_EMAILS` + credenciales de Cloudflare R2 con **`R2_KEY_PREFIX=dev`** (para no mezclar imágenes de prueba con producción).

> ⚠️ **Regla de oro:** nunca envíes tus archivos `.env.local` por capturas públicas ni los subas a GitHub. El proyecto ya los ignora automáticamente.

### Paso 4 — Encender el proyecto en local
Abre dos terminales (o pídele a tu asistente que las levante):
```bash
# Terminal 1 — Tienda pública 3D
npm run dev:physical
# Abrir en el navegador: http://localhost:3001

# Terminal 2 — Panel Admin
npm run dev:admin
# Abrir en el navegador: http://localhost:3002
```
En `http://localhost:3002` inicia sesión con la cuenta de administradora que Roiner te creó.

---

## 4. Cómo trabajar día a día (sin ser técnica)

Tu trabajo es decidir **qué mejora quieres lograr** y **verificar que se vea y funcione bien en pantalla** (móvil y escritorio). Todo lo técnico (código, validaciones, Git, Pull Requests) lo resuelve el asistente de IA siguiendo las reglas que ya están guardadas en el repositorio.

### Abre siempre tu asistente en la raíz `raketech/`
Al abrir la carpeta raíz, el asistente carga automáticamente:
- **`AGENTS.md` / `CLAUDE.md`**: reglas de trabajo, español neutro y comandos.
- **Graphify (`graphify-out/`)**: mapa completo del código para no romper dependencias.
- **El Semáforo de Cambios (`docs/harness/semaforo.md`)**: te protege de tocar zonas delicadas sin avisar.

---

## 5. Cómo trabajamos las tareas (Semáforo ágil 🟢 / 🟡 / 🔴)

La idea es que tengas **total libertad para construir todo el frontend** sin estar preguntando a cada rato, manteniendo siempre un buen código y una base sólida:

- **🟢 Verde (autonomía total — la mayoría del trabajo):** pantallas, secciones nuevas, estilos, filtros, buscador, tarjetas, mejoras visuales o móviles. Se construye directo con buen código, el asistente valida todo y te dice qué mirar en pantalla.
- **🟡 Amarillo (conversar "qué y por qué" antes de empezar — sin molestar a Roiner):** cuando quieras construir un **módulo grande nuevo** o **cambiar/quitar algo que ya existe**. Antes de escribir código, el asistente te pedirá contarle **qué quieres lograr y por qué** para armar una solución eficiente desde el inicio. Si tienes clara la idea, lo hace tranquilo sin frenar el flujo.
- **🔴 Rojo (consultar a Roiner solo en casos puntuales):** únicamente si algo **no tiene sentido o no es viable** técnica/funcionalmente, o si toca **seguridad real** (reglas de Firebase, permisos de cuentas admin, credenciales de Cloudflare R2 o sanitización). En ese caso el asistente arma un aviso corto con `/aviso-roiner` para que Roiner decida rápido.

---

## 6. Tablero de tareas en Notion (`/tarea-crear` y `/tarea-normalizar`)

El seguimiento y estado del proyecto vive en el **Tablero de Tareas de Raketech 3D en Notion** (`Por normalizar` → `Listo` → `En progreso` → `En revisión (PR)` → `Completado`).

Para que cada tarea quede clara antes de empezar a programarla, el repo incluye dos comandos listos para tu asistente de IA:

- **`/tarea-crear`**: le cuentas tu idea con tus palabras (no hace falta usar términos técnicos) y el asistente revisa el proyecto, valida si ya existe algo similar, define talla (`S`/`M`/`L`), escribe criterios claros de qué tiene que pasar en pantalla y crea la tarjeta en Notion tras tu confirmación.
- **`/tarea-normalizar`**: si ya dejaste una idea suelta en Notion (en `Por normalizar`), el asistente la lee, comprueba cómo funciona la pantalla hoy y la deja normalizada y lista en `Listo` para tomarla sin perder tiempo ni adivinar.

---

## 7. Reglas de oro para mantener la tienda rápida y segura

1. **Nunca subir cambios directo a `main`:** cada mejora va en una rama nueva (`feat/...` o `fix/...`) y se envía mediante un **Pull Request (PR)** para que Roiner revise y apruebe.
2. **Revisar en móvil y escritorio:** cada cambio visual se prueba en pantalla de celular (`375px`) y computadora (`1280px`), tanto en **modo oscuro** como en **modo claro**.
3. **Imágenes livianas:** las fotos de productos siempre se cargan desde el Panel Admin (que las convierte a WebP optimizado) y nunca se pegan imágenes gigantes sin comprimir en el código.
4. **No agregar librerías nuevas sin OK de Roiner:** mantiene la tienda liviana y sin vulnerabilidades.
5. **Validación automática antes de entregar:** antes de abrir un PR, el asistente siempre corre:
   ```bash
   npm run check   # revisa tipos, estilo de código y tests de seguridad
   npm run build   # comprueba que ambas apps compilen para producción
   ```
   Además, GitHub Actions vuelve a correr estos chequeos automáticamente en cada Pull Request.

---

## 8. Plantilla rápida para pedirle una tarea a tu asistente de IA

- **Para crear o normalizar una tarea en el board:**
  > *"Usa `/tarea-crear` (o `/tarea-normalizar`): quiero [cuenta tu idea y por qué la necesitas]."*
- **Para construir directamente una tarea que ya está en `Listo`:**
  > *"Lee `AGENTS.md` y toma la tarea [nombre o enlace de Notion]. Si es un módulo grande o cambia algo existente, alineemos primero el enfoque en palabras simples; si no, constrúyelo directo con buen código y buena performance."*

---

## 9. Mapa del proyecto y archivos útiles

- **Guía de agentes:** `AGENTS.md` y `CLAUDE.md`
- **Formato y normalización de tareas:** `docs/harness/formato-tareas.md`
- **Semáforo y zonas de riesgo:** `docs/harness/semaforo.md` y `docs/harness/zonas.md`
- **Reglas de Performance y Mobile:** `docs/PERFORMANCE_AND_MOBILE.md`
- **Arquitectura y esquema de Firebase:** `docs/ARCHITECTURE.md`
- **Mapa de conocimiento Graphify:** `graphify-out/GRAPH_REPORT.md` y `graphify-out/graph.html`
- **Plantilla de Pull Request:** `.github/pull_request_template.md`

---

## 10. Checklist de Roiner para dar acceso a la nueva colaboradora

- [ ] Invitar a su cuenta de GitHub al repo `Roiner994/raketech` (y activar Branch Protection en `main` exigiendo PR + check de CI `Typecheck, Lint, Tests & Build`).
- [ ] Crear su usuario en **Firebase Console → Authentication** (correo + contraseña).
- [ ] Agregar su correo en `firestore.rules` (función `isAdmin()`) y correr `firebase deploy --only firestore:rules,storage`.
- [ ] Agregar su correo en `ADMIN_EMAILS` y `NEXT_PUBLIC_ADMIN_EMAILS` en Vercel (`raketech-admin`) y en el `.env.local` que le compartas.
- [ ] Entregarle sus `.env.local` por un canal privado (con `R2_KEY_PREFIX=dev` para pruebas locales).
- [ ] Compartirle esta página de Notion y asignarle su primera tarea (ideal empezar con una tarea 🟢 o 🟡 pequeña para probar el flujo completo hasta PR).
