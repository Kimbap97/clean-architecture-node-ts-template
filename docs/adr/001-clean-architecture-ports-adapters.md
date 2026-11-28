# ADR 001: Adopción de Arquitectura Limpia (Ports & Adapters)

## Contexto
Se requiere un repositorio plantilla reutilizable donde el núcleo de negocio no quede acoplado al framework HTTP ni al motor de base de datos.

## Decisión
Separar el proyecto en tres capas concéntricas con regla de dependencia hacia adentro:
1. `domain`: Entidades, reglas de negocio, errores de dominio y puertos (interfaces).
2. `application`: Casos de uso que orquestan el dominio.
3. `infrastructure`: Implementaciones concretas (Express, repositorios en memoria/SQL, middlewares).

## Consecuencias
- **Positivas:** Permite testear reglas de negocio en milisegundos sin levantar servidores ni bases de datos, y reemplazar Express o la persistencia sin modificar `domain` ni `application`.
- **Trade-offs:** Mayor cantidad de archivos e interfaces iniciales frente a un CRUD acoplado tradicional.
