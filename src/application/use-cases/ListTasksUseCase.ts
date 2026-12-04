import type { TaskProps } from '../../domain/entities/Task.js';
import type { TaskRepository } from '../../domain/ports/TaskRepository.js';

export class ListTasksUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(): Promise<TaskProps[]> {
    const tasks = await this.taskRepository.findAll();
    return tasks.map((task) => task.toPrimitives());
  }
}
