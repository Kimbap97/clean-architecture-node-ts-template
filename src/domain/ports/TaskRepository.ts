import type { Task } from '../entities/Task.js';

export interface TaskRepository {
  save(task: Task): Promise<void>;
  findById(id: string): Promise<Task | undefined>;
  findAll(): Promise<readonly Task[]>;
  delete(id: string): Promise<void>;
}
