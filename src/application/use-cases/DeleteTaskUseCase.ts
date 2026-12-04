import type { TaskRepository } from '../../domain/ports/TaskRepository.js';
import { ApplicationError } from '../errors/ApplicationError.js';

export interface DeleteTaskInput {
  readonly id: string;
}

export class DeleteTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(input: DeleteTaskInput): Promise<void> {
    const task = await this.taskRepository.findById(input.id);
    if (!task) {
      throw new ApplicationError('La tarea solicitada no existe.', 'TASK_NOT_FOUND', 404);
    }

    await this.taskRepository.delete(input.id);
  }
}
