import { Request, Response, NextFunction } from 'express';
import { CreateTaskUseCase } from '../../../application/use-cases/CreateTaskUseCase.js';
import { ListTasksUseCase } from '../../../application/use-cases/ListTasksUseCase.js';

export class TaskController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly listTasksUseCase: ListTasksUseCase
  ) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const title = typeof req.body?.title === 'string' ? req.body.title : '';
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
