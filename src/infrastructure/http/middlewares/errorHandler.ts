import type { NextFunction, Request, Response } from 'express';
import { DomainError } from '../../../domain/errors/DomainError.js';
import { ApplicationError } from '../../../application/errors/ApplicationError.js';

interface HttpError extends Error {
  status?: number;
  type?: string;
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  const httpError = typeof err === 'object' && err !== null ? (err as HttpError) : undefined;

  if (err instanceof DomainError) {
    res.status(400).json({ error: err.code, message: err.message });
    return;
  }

  if (err instanceof ApplicationError) {
    res.status(err.statusCode).json({ error: err.code, message: err.message });
    return;
  }

  if (httpError?.type === 'entity.parse.failed') {
    res.status(400).json({ error: 'INVALID_JSON', message: 'El cuerpo debe contener JSON válido.' });
    return;
  }

  if (httpError?.type === 'entity.too.large') {
    res.status(413).json({ error: 'PAYLOAD_TOO_LARGE', message: 'El cuerpo de la solicitud supera el límite permitido.' });
    return;
  }

  if (typeof httpError?.status === 'number' && httpError.status >= 400 && httpError.status < 500) {
    res.status(httpError.status).json({ error: 'BAD_REQUEST', message: 'La solicitud no es válida.' });
    return;
  }

  console.error(err);
  res.status(500).json({ error: 'INTERNAL_SERVER_ERROR', message: 'Error inesperado del servidor.' });
}
