import type { Task } from '../../domain/entities/Task.js';
import type { TaskRepository } from '../../domain/ports/TaskRepository.js';

export class InMemoryTaskRepository implements TaskRepository {
  private readonly items = new Map<string, Task>();

  async save(task: Task): Promise<void> {
    this.items.set(task.toPrimitives().id, task);
  }

  async findById(id: string): Promise<Task | undefined> {
    return this.items.get(id);
  }

  async findAll(): Promise<readonly Task[]> {
    return Array.from(this.items.values());
  }

  async delete(id: string): Promise<void> {
    this.items.delete(id);
  }
}
