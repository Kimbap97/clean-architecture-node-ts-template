import { describe, it, expect } from 'vitest';
import { CreateTaskUseCase } from '../src/application/use-cases/CreateTaskUseCase.js';
import { InMemoryTaskRepository } from '../src/infrastructure/persistence/InMemoryTaskRepository.js';
import { DomainError } from '../src/domain/errors/DomainError.js';

describe('CreateTaskUseCase', () => {
  it('crea una tarea válida sin depender de HTTP o base de datos real', async () => {
    const repo = new InMemoryTaskRepository();
    const useCase = new CreateTaskUseCase(repo);

    const result = await useCase.execute({ title: 'Diseñar arquitectura base' });

    expect(result.title).toBe('Diseñar arquitectura base');
    expect(result.completed).toBe(false);
    expect(await repo.findAll()).toHaveLength(1);
  });

  it('lanza DomainError si el título tiene menos de 3 caracteres', async () => {
    const repo = new InMemoryTaskRepository();
    const useCase = new CreateTaskUseCase(repo);

    await expect(useCase.execute({ title: 'ab' })).rejects.toThrow(DomainError);
  });
});
