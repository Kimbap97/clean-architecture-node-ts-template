# Clean Architecture · Node.js + TypeScript

[![CI](https://github.com/Kimbap97/clean-architecture-node-ts-template/actions/workflows/ci.yml/badge.svg)](https://github.com/Kimbap97/clean-architecture-node-ts-template/actions/workflows/ci.yml)

Plantilla pequeña y lista para extender para crear APIs con arquitectura limpia y Ports & Adapters. Las reglas del negocio viven en `domain`, los casos de uso en `application` y Express junto con los adaptadores concretos en `infrastructure`.

## Requisitos

- Node.js 20 o superior
- npm

## Inicio rápido

```bash
npm ci
npm run dev
```

El servidor queda disponible en `http://localhost:3000`. Para cambiar el puerto, define `PORT` (debe estar entre 1 y 65535).

```bash
npm test       # ejecuta Vitest una vez
npm run build  # compila TypeScript a dist/
npm start      # inicia la versión compilada
```

## Estructura

```text
src/
├── domain/                 # Entidades, errores y puertos
├── application/            # Casos de uso
└── infrastructure/
    ├── http/               # Express, controladores y middleware
    └── persistence/        # Adaptadores de persistencia
tests/                      # Pruebas de casos de uso
docs/adr/                   # Decisiones de arquitectura
```

Las dependencias apuntan hacia el dominio: `domain` no conoce Express ni la base de datos; `application` depende de puertos; `infrastructure` implementa esos puertos y conecta el sistema. `createApp()` permite componer la API sin abrir un puerto e inyectar otro `TaskRepository`, lo que facilita probarla y reemplazar la persistencia.

## API de ejemplo

### `GET /health`

Comprueba que el proceso responde:

```json
{ "status": "ok" }
```

### `POST /tasks`

Crea una tarea. El título se recorta y debe tener entre 3 y 120 caracteres.

```bash
curl -X POST http://localhost:3000/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Preparar el proyecto"}'
```

Responde `201 Created` con la tarea creada.

### `GET /tasks`

Lista las tareas creadas durante la vida del proceso. La implementación inicial usa memoria; los datos se reinician al reiniciar el servidor.

### `GET /tasks/:id`

Devuelve una tarea por su identificador o `404 Not Found` si no existe.

### `PATCH /tasks/:id/complete`

Marca una tarea como completada. La operación es idempotente: repetirla conserva el estado completado. Responde `200 OK` con la tarea actualizada o `404 Not Found` si el identificador no existe.

```bash
curl -X PATCH http://localhost:3000/tasks/ID_DE_TAREA/complete
```

### `DELETE /tasks/:id`

Elimina una tarea y responde `204 No Content`. Devuelve `404 Not Found` si no existe.

```bash
curl -X DELETE http://localhost:3000/tasks/ID_DE_TAREA
```

Los errores tienen un formato JSON estable con `error` y `message`. JSON mal formado responde `400`, cuerpos mayores a 10 KB responden `413`, tareas inexistentes responden `404` y rutas inexistentes responden `404`.

## Integración continua

Cada push a `main` y cada pull request ejecutan instalación reproducible (`npm ci`), compilación, pruebas unitarias y HTTP, y `npm audit` sobre Node.js 20, 22 y 24.

## Extender la plantilla

1. Añade reglas y entidades en `domain`.
2. Declara puertos en `domain/ports` y casos de uso en `application/use-cases`.
3. Implementa adaptadores en `infrastructure` y conéctalos en `createApp()`.
4. Añade pruebas para reglas y casos de uso en `tests`.
5. Registra decisiones importantes en `docs/adr`.

Consulta [ADR 001](docs/adr/001-clean-architecture-ports-adapters.md) para la decisión de arquitectura.
