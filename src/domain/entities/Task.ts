import { DomainError } from '../errors/DomainError.js';

export interface TaskProps {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

export class Task {
  private constructor(private readonly props: TaskProps) {}

  static create(id: string, rawTitle: string): Task {
    if (!id.trim()) {
      throw new DomainError('El identificador de la tarea es obligatorio.', 'INVALID_ID');
    }

    const title = rawTitle.trim();
    if (title.length < 3) {
      throw new DomainError('El título debe tener al menos 3 caracteres.', 'INVALID_TITLE');
    }
    if (title.length > 120) {
      throw new DomainError('El título no puede superar los 120 caracteres.', 'INVALID_TITLE');
    }

    return new Task({
      id,
      title,
      completed: false,
      createdAt: new Date(),
    });
  }

  toPrimitives(): TaskProps {
    return { ...this.props, createdAt: new Date(this.props.createdAt) };
  }
}
