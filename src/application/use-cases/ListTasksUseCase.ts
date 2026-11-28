import { TaskRepository } from '../../domain/ports/TaskRepository.js';

export class ListTasksUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute() {
    const tasks = await this.taskRepository.findAll();
    return tasks.map((task) => task.toPrimitives());
  }
}
