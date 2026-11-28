import { Request, Response, NextFunction } from 'express';
import { DomainError } from '../../../domain/errors/DomainError.js';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof DomainError) {
    res.status(400).json({ error: err.code, message: err.message });
    return;
  }

  console.error(err);
  res.status(500).json({ error: 'INTERNAL_SERVER_ERROR', message: 'Error inesperado del servidor.' });
}
