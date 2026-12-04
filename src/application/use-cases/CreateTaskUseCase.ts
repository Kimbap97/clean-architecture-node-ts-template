import { randomUUID } from 'node:crypto';
import { Task, type TaskProps } from '../../domain/entities/Task.js';
import type { TaskRepository } from '../../domain/ports/TaskRepository.js';

export interface CreateTaskInput {
  readonly title: string;
}

export class CreateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(input: CreateTaskInput): Promise<TaskProps> {
    const task = Task.create(randomUUID(), input.title);
    await this.taskRepository.save(task);
    return task.toPrimitives();
  }
}
