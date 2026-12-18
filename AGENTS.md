# Reglas para agentes de IA en este repositorio

Este archivo lo leen Codex y otros agentes. `CLAUDE.md` apunta aquí.

## Contexto

DocFlow es un proyecto de portafolio: una app Angular que se migra paso a paso de Angular 18 clásico a Angular 22 moderno. El valor está en que cada paso sea pequeño, explicable y medido.

## Reglas

1. **Un paso de migración por rama y por PR.** No mezcles pasos (por ejemplo, no conviertas a Signals mientras migras a standalone).
2. **Usa primero los schematics oficiales** (`ng update`, `ng g @angular/core:standalone`, `ng g @angular/core:control-flow`) y luego corrige a mano lo que quede.
3. **Las pruebas deben pasar** (`npm test`) y la app debe compilar (`npx ng build`) antes de dar un paso por terminado.
4. **No cambies las reglas del flujo** en `src/app/core/models/workflow.ts` sin una prueba que lo justifique.
5. **Explica cada cambio no obvio** en la descripción del PR: qué, por qué y qué alternativa descartaste.
6. **Al terminar un paso, actualiza `docs/MIGRATION.md`** con lo que cambió y lo que se rompió.
7. Datos siempre inventados. Nunca uses nombres, código ni información de clientes reales.

## Comandos

- `npm run dev`: API simulada + app
- `npm test`: pruebas con Jest
- `npx ng build`: build de producción (anota el tamaño del bundle)
