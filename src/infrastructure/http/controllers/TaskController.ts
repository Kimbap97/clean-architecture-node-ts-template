import type { NextFunction, Request, Response } from 'express';
import { CreateTaskUseCase } from '../../../application/use-cases/CreateTaskUseCase.js';
import { ListTasksUseCase } from '../../../application/use-cases/ListTasksUseCase.js';
import { CompleteTaskUseCase } from '../../../application/use-cases/CompleteTaskUseCase.js';
import { DeleteTaskUseCase } from '../../../application/use-cases/DeleteTaskUseCase.js';
import { GetTaskUseCase } from '../../../application/use-cases/GetTaskUseCase.js';

export class TaskController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly listTasksUseCase: ListTasksUseCase,
    private readonly completeTaskUseCase: CompleteTaskUseCase,
    private readonly deleteTaskUseCase: DeleteTaskUseCase,
    private readonly getTaskUseCase: GetTaskUseCase
  ) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const title =
        typeof req.body === 'object' && req.body !== null && 'title' in req.body
          ? req.body.title
          : undefined;

      if (typeof title !== 'string') {
        res.status(400).json({
          error: 'INVALID_TITLE',
          message: 'El campo "title" es obligatorio y debe ser texto.',
        });
        return;
      }

      const created = await this.createTaskUseCase.execute({ title });
      res.status(201).json(created);
    } catch (error) {
      next(error);
    }
  };

  list = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const tasks = await this.listTasksUseCase.execute();
      res.status(200).json(tasks);
    } catch (error) {
      next(error);
    }
  };

  get = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id;
      if (!id) {
        res.status(400).json({ error: 'INVALID_ID', message: 'El identificador de la tarea es obligatorio.' });
        return;
      }

      const task = await this.getTaskUseCase.execute({ id });
      res.status(200).json(task);
    } catch (error) {
      next(error);
    }
  };

  complete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id;
      if (!id) {
        res.status(400).json({ error: 'INVALID_ID', message: 'El identificador de la tarea es obligatorio.' });
        return;
      }

      const task = await this.completeTaskUseCase.execute({ id });
      res.status(200).json(task);
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id;
      if (!id) {
        res.status(400).json({ error: 'INVALID_ID', message: 'El identificador de la tarea es obligatorio.' });
        return;
      }

      await this.deleteTaskUseCase.execute({ id });
      res.status(204).end();
    } catch (error) {
      next(error);
    }
  };
}
