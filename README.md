# Clean Architecture Template (Node.js + TypeScript)

Modelo arquitectonico de referencia basado en Clean Architecture / Ports & Adapters.

## Estructura
- src/domain: Entidades, errores de dominio y puertos.
- src/application: Casos de uso.
- src/infrastructure: Adaptadores HTTP (Express), persistencia y composicion en server.ts.
- tests: Pruebas unitarias con Vitest.
- docs/adr: Decisiones arquitectonicas.

## Comandos
- npm install
- npm test
- npm run build
- npm run dev

## Endpoints
- POST /tasks con body {"title": "Nueva tarea"}
- GET /tasks
