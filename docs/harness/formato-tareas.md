# Formato de Tareas — Raketech 3D (Board en Notion)

Estándar común para crear y normalizar tareas en el **Tablero de Tareas de Raketech 3D en Notion**, de modo que cuando la colaboradora pida una nueva funcionalidad o cuando un agente/dev tome la tarjeta, tenga toda la información necesaria sin adivinar ni retrabajar.

- **Home del proyecto en Notion:** `https://app.notion.com/p/43c877b2c07881998b2df4ba78e837ed` (`Cerebro / 📁 Proyectos / Raketech 3D`)
- **Tablero de Tareas (DB):** `https://app.notion.com/p/43c877b2c078815a9d80d626440d8e45`
- **Data Source (para MCP de Notion):** `collection://43c877b2-c078-812a-b347-000bcb86ebb6`
- **Prefijo de IDs:** `RK3D` (ej. `RK3D-1`, criterios `RK3D-N-1`, `RK3D-N-2`…)

---

## 1. Tallas (`S` / `M` / `L`)

La talla va al inicio del título entre paréntesis:

| Talla | Cuándo usarla | Cómo se ejecuta |
|---|---|---|
| `(S)` | Cambio puntual y claro (copy, estilo, ajuste en 1 pantalla o bug pequeño). | Se construye directo (🟢). |
| `(M)` | Varios pasos, toca más de una pantalla, componente compartido o modifica/quita algo existente. | Se alinea primero "qué y por qué" + barrido de impacto con Graphify (🟡), luego se implementa tranquilo. |
| `(L)` | Módulo grande nuevo (varias pantallas/flujos). | Antes de codear, se divide en sub-tareas `(S)` o `(M)` ordenadas. |

---

## 2. Convención de título y propiedades del Board en Notion

**Título:** `(S|M|L) [Área] Título corto y claro`
- Áreas válidas: `[Tienda 3D]`, `[Admin]`, `[UI]`, `[Seguridad]`.
- Ejemplos:
  - `(S) [Tienda 3D] Agregar filtro por categoría en el catálogo`
  - `(M) [Admin] Permitir duplicar un producto 3D existente`

**Propiedades del Board en Notion:**
- **Estado:** `Por normalizar` → `Listo` → `En progreso` → `En revisión (PR)` → `Completado`
- **Talla:** `S` | `M` | `L`
- **Tipo:** `Feature` | `Mejora` | `Bug`
- **Área:** `Tienda 3D` | `Panel Admin` | `UI Compartida` | `Seguridad`
- **Semáforo:** `🟢 Verde` | `🟡 Amarillo` | `🔴 Rojo`
- **Responsable:** persona asignada
- **PR:** enlace al Pull Request en GitHub

---

## 3. Plantilla del cuerpo de la tarea

Toda tarjeta en estado `Listo` debe contener estas secciones en español neutro (tuteo):

```markdown
### Objetivo (Como / Quiero / Para)
Como <cliente / administradora>, quiero <qué acción o mejora>, para <beneficio concreto>.

### Contexto / Problema
<Qué pasa hoy o qué necesidad cubre, con un ejemplo real de pantalla o flujo. Sin contraseñas ni datos sensibles.>

### Criterios de aceptación
- `RK-N-1`: Cuando <acción/condición>, entonces <resultado visible verificable>.
- `RK-N-2`: Cuando <acción/condición>, entonces <resultado visible verificable>.
- `RK-N-3`: En móvil (`375px`) y escritorio (`1280px`), y en modo claro/oscuro, <comportamiento esperado>.

### Cómo se probará
1. Abrir <URL / pantalla>.
2. Realizar <paso concreto> → Deberías ver: <resultado>.

### Qué NO se toca
- <Módulos, pantallas o reglas que quedan fuera de alcance en esta tarjeta.>

### Alcance / Semáforo
- <🟢 Verde / 🟡 Amarillo / 🔴 Rojo> — <motivo en una línea>

### Notas técnicas (llenado por el agente)
- Archivos / componentes probables (vía `graphify-out/`): `<rutas>`
- Dependencias o cuidados: <si aplica>
```
