import { Task } from '../../domain/entities/Task.js';
import { TaskRepository } from '../../domain/ports/TaskRepository.js';

export class InMemoryTaskRepository implements TaskRepository {
  private readonly items: Task[] = [];

  async save(task: Task): Promise<void> {
    this.items.push(task);
  }

  async findAll(): Promise<Task[]> {
    return [...this.items];
  }
}
