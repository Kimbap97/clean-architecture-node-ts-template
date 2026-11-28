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
    const title = rawTitle.trim();
    if (title.length < 3) {
      throw new DomainError('El título debe tener al menos 3 caracteres.', 'INVALID_TITLE');
    }

    return new Task({
      id,
      title,
      completed: false,
      createdAt: new Date(),
    });
  }

  toPrimitives(): TaskProps {
    return { ...this.props };
  }
}
