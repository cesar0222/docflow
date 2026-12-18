# Bitácora de migración: Angular 18 → Angular 22

Cada paso se hace en su propia rama y Pull Request. Completa cada sección al terminar el paso.

## Métricas

Mide con `npx ng build` (tamaño del bundle inicial), Lighthouse en modo incógnito sobre la build de producción y `npx jest --coverage`.

| Métrica | v1-legacy (Angular 18) | v2-modern (Angular 22) | Cambio |
|---|---|---|---|
| Bundle inicial (transferido) | 96.91 kB | | |
| Bundle inicial (sin comprimir) | 349.81 kB | | |
| Chunk lazy de documentos | 58.27 kB | | |
| Lighthouse Performance | | | |
| Líneas de código en `src/app` | | | |
| Suscripciones manuales (`subscribe`) | | | |
| Pruebas / cobertura | 10 pruebas / | | |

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
