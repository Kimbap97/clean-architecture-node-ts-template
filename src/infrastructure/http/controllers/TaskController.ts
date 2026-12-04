import type { NextFunction, Request, Response } from 'express';
import { CreateTaskUseCase } from '../../../application/use-cases/CreateTaskUseCase.js';
import { ListTasksUseCase } from '../../../application/use-cases/ListTasksUseCase.js';

export class TaskController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly listTasksUseCase: ListTasksUseCase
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
}
