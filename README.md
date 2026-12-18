# DocFlow

Aplicación de aprobación de documentos tributarios por jurisdicción de EE.UU., construida en **Angular 18 clásico** (NgModules, Zone.js, NgRx Store, Reactive Forms) y migrada paso a paso a **Angular 22** (standalone, Signals, zoneless, Signal Forms).

> El objetivo del proyecto es documentar una migración real y medida. Cada paso está en su propio Pull Request y los resultados están en [docs/MIGRATION.md](docs/MIGRATION.md).

<!-- TODO: agrega aquí una captura o un GIF de la app y el enlace a la demo desplegada -->

## Funcionalidades

- Lista de documentos con filtros por estado, jurisdicción y texto.
- Alta de documentos con validaciones.
- Flujo de estados: Borrador → En revisión → Aprobado o Rechazado → Firmado.
- Acciones según el rol (Autor, Revisor, Aprobador) y un guard que protege el alta.
- Historial de cambios por documento.

## Stack

| | Versión 1 (`v1-legacy`) | Versión 2 (`v2-modern`) |
|---|---|---|
| Framework | Angular 18, NgModules | Angular 22, standalone |
| Detección de cambios | Zone.js | Zoneless |
| Estado | NgRx Store + Effects | Signals / NgRx SignalStore |
| Formularios | Reactive Forms | Signal Forms |
| HTTP | HttpClient + interceptor de clase | `httpResource()` + interceptor funcional |
| Templates | `*ngIf`, `*ngFor` | `@if`, `@for`, `@defer` |
| Tests | Jest | Jest |

## Cómo ejecutarlo

Requisitos: Node.js 20 o 22.

```bash
npm install
npm run dev        # levanta la API simulada (puerto 3000) y la app (puerto 4200)
npm test           # pruebas con Jest
```

La API simulada usa `json-server` sobre `mock-api/db.json`. Todos los datos son inventados.

## Estructura

```
src/app/
├── core/
│   ├── models/          # tipos y reglas del flujo (workflow.ts)
│   ├── services/        # API y rol simulado
│   ├── guards/          # guard de clase (se migra a funcional)
│   └── interceptors/    # interceptor de clase (se migra a funcional)
├── store/documents/     # NgRx: actions, reducer, selectors, effects
├── features/documents/  # módulo lazy: lista, formulario, detalle
└── shared/              # componentes reutilizables (status-badge)
mock-api/db.json         # datos de prueba
docs/MIGRATION.md        # bitácora y métricas de la migración
```

## Uso de IA

El desarrollo se hizo con apoyo de agentes de IA (Claude, OpenAI Codex) siguiendo las reglas de [AGENTS.md](AGENTS.md). Las decisiones de arquitectura y la revisión de cada cambio son propias.
