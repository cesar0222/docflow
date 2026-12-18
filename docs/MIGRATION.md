# Bitácora de migración: Angular 18 → Angular 22

Cada paso se hace en su propia rama y Pull Request. Completa cada sección al terminar el paso.

## Métricas

Mide con `npx ng build` (tamaño del bundle inicial), Lighthouse en modo incógnito sobre la build de producción y `npx jest --coverage`.

| Métrica | v1-legacy (Angular 18) | v2-modern (Angular 22) | Cambio |
|---|---|---|---|
| Bundle inicial (transferido) | 96.99 kB | | |
| Bundle inicial (sin comprimir) | 349.94 kB | | |
| Chunk lazy de documentos | 60.08 kB | | |
| Lighthouse Performance | | | |
| Líneas de código en `src/app` | | | |
| Suscripciones manuales (`subscribe`) | | | |
| Pruebas | 32 (7 suites) | | |
| Cobertura de líneas | 69.36% | | |
| Cobertura de ramas | 72.09% | | |

Los valores de v1-legacy incluyen la edición de borradores y se midieron el 18/12/2026.

## Línea base de pruebas (v1-legacy)

`npm run test:coverage`: 7 suites, 32 pruebas, todas pasando.

| Suite | Pruebas | Qué cubre |
|---|---|---|
| `workflow.spec.ts` | 6 | Transiciones permitidas y prohibidas por rol; quién puede editar |
| `documents.reducer.spec.ts` | 6 | Carga, cambio de estado, edición, errores y filtros |
| `documents.effects.spec.ts` | 8 | Carga, alta, cambios de estado y edición, incluidos los casos sin permiso |
| `document-form.component.spec.ts` | 7 | Validaciones, alta, edición y bloqueo por estado y por rol |
| `author.guard.spec.ts` | 2 | Acceso del autor y redirección de otros roles |
| `api-error.interceptor.spec.ts` | 2 | Mensajes de error sin conexión y por código HTTP |
| `status-badge.component.spec.ts` | 1 | Etiqueta y estilo del estado |

| Cobertura | Statements | Branches | Functions | Lines |
|---|---|---|---|---|
| Total | 69.60% | 72.09% | 71.95% | 69.36% |

**Cubierto al 100%:** reglas del flujo (`workflow.ts`), guard, interceptor y `status-badge`. Store: 94% de statements; formulario: 98%.

**Sin cubrir (pendiente):**

- `document-list.component.ts` y `document-detail.component.ts` (0%): no tienen pruebas de componente.
- `app.component.ts` (0%): selector de rol del encabezado.
- `documents-api.service.ts` (50%): falta probar las llamadas HTTP con `HttpTestingController`.

Durante la migración, las pruebas de effects y del formulario se reescriben al pasar a Signals y Signal Forms. Que sigan pasando es el criterio para dar por terminado cada paso.

## Pasos

### 1. Actualización de versión (18 → 22)

- **Qué cambió:**
- **Comandos:** `npx ng update @angular/core@19 @angular/cli@19`, luego 20, 21 y 22 (y `@ngrx/*` a la versión equivalente).
- **Qué se rompió y cómo lo resolví:**

### 2. Standalone components

- **Qué cambió:**
- **Comando:** `npx ng g @angular/core:standalone`
- **Qué se rompió y cómo lo resolví:**

### 3. Nuevo control flow

- **Qué cambió:**
- **Comando:** `npx ng g @angular/core:control-flow`
- **Qué se rompió y cómo lo resolví:**

### 4. Guards e interceptores funcionales

- **Qué cambió:**
- **Qué se rompió y cómo lo resolví:**

### 5. Estado con Signals

- **Qué cambió:**
- **Decisión:** qué quedó en RxJS y por qué.
- **Qué se rompió y cómo lo resolví:**

### 6. `httpResource()`

- **Qué cambió:**
- **Qué se rompió y cómo lo resolví:**

### 7. Signal Forms

- **Qué cambió:**
- **Qué se rompió y cómo lo resolví:**

### 8. Zoneless

- **Qué cambió:**
- **Qué se rompió y cómo lo resolví:**

## Cuándo uso Signals y cuándo RxJS

<!-- Tu conclusión después de la migración. Es una pregunta típica de entrevista. -->

## Cómo usé la IA

<!-- Qué le pediste, qué aceptaste, qué corregiste y por qué. -->
