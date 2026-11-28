import { randomUUID } from 'node:crypto';
import { Task } from '../../domain/entities/Task.js';
import { TaskRepository } from '../../domain/ports/TaskRepository.js';

export interface CreateTaskInput {
  title: string;
}

export class CreateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(input: CreateTaskInput) {
    const task = Task.create(randomUUID(), input.title);
    await this.taskRepository.save(task);
    return task.toPrimitives();
  }
}
