import { DomainError } from '../errors/DomainError.js';

export interface TaskProps {
  readonly id: string;
  readonly title: string;
  readonly completed: boolean;
  readonly createdAt: Date;
}

export class Task {
  private constructor(private readonly props: TaskProps) {}

  static create(id: string, rawTitle: string): Task {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw new DomainError('El identificador de la tarea es obligatorio.', 'INVALID_ID');
    }

    if (typeof rawTitle !== 'string') {
      throw new DomainError('El título debe ser texto.', 'INVALID_TITLE');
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

  complete(): Task {
    if (this.props.completed) {
      return this;
    }

    return new Task({
      ...this.props,
      completed: true,
      createdAt: new Date(this.props.createdAt),
    });
  }

  toPrimitives(): TaskProps {
    return { ...this.props, createdAt: new Date(this.props.createdAt) };
  }
}
