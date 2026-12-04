import type { TaskProps } from '../../domain/entities/Task.js';
import type { TaskRepository } from '../../domain/ports/TaskRepository.js';
import { ApplicationError } from '../errors/ApplicationError.js';

export interface CompleteTaskInput {
  readonly id: string;
}

export class CompleteTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(input: CompleteTaskInput): Promise<TaskProps> {
    const task = await this.taskRepository.findById(input.id);
    if (!task) {
      throw new ApplicationError('La tarea solicitada no existe.', 'TASK_NOT_FOUND', 404);
    }

    const completedTask = task.complete();
    await this.taskRepository.save(completedTask);
    return completedTask.toPrimitives();
  }
}
