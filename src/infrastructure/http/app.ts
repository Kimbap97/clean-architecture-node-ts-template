import express, { type ErrorRequestHandler } from 'express';
import { InMemoryTaskRepository } from '../persistence/InMemoryTaskRepository.js';
import { CreateTaskUseCase } from '../../application/use-cases/CreateTaskUseCase.js';
import { ListTasksUseCase } from '../../application/use-cases/ListTasksUseCase.js';
import { CompleteTaskUseCase } from '../../application/use-cases/CompleteTaskUseCase.js';
import { DeleteTaskUseCase } from '../../application/use-cases/DeleteTaskUseCase.js';
import { GetTaskUseCase } from '../../application/use-cases/GetTaskUseCase.js';
import { TaskController } from './controllers/TaskController.js';
import { errorHandler } from './middlewares/errorHandler.js';
import type { TaskRepository } from '../../domain/ports/TaskRepository.js';

export interface AppDependencies {
  readonly taskRepository?: TaskRepository;
}

export function createApp(dependencies: AppDependencies = {}) {
  const app = express();
  const taskRepository = dependencies.taskRepository ?? new InMemoryTaskRepository();
  const taskController = new TaskController(
    new CreateTaskUseCase(taskRepository),
    new ListTasksUseCase(taskRepository),
    new CompleteTaskUseCase(taskRepository),
    new DeleteTaskUseCase(taskRepository),
    new GetTaskUseCase(taskRepository)
  );

  app.disable('x-powered-by');
  app.use(express.json({ limit: '10kb' }));
  app.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));
  app.post('/tasks', taskController.create);
  app.get('/tasks/:id', taskController.get);
  app.get('/tasks', taskController.list);
  app.patch('/tasks/:id/complete', taskController.complete);
  app.delete('/tasks/:id', taskController.delete);
  app.use((_req, res) => res.status(404).json({
    error: 'NOT_FOUND',
    message: 'La ruta solicitada no existe.',
  }));
  app.use(errorHandler as ErrorRequestHandler);

  return app;
}
