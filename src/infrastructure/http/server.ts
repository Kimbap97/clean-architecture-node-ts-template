import express from 'express';
import { InMemoryTaskRepository } from '../persistence/InMemoryTaskRepository.js';
import { CreateTaskUseCase } from '../../application/use-cases/CreateTaskUseCase.js';
import { ListTasksUseCase } from '../../application/use-cases/ListTasksUseCase.js';
import { TaskController } from './controllers/TaskController.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();
app.use(express.json());

const taskRepository = new InMemoryTaskRepository();
const createTaskUseCase = new CreateTaskUseCase(taskRepository);
const listTasksUseCase = new ListTasksUseCase(taskRepository);
const taskController = new TaskController(createTaskUseCase, listTasksUseCase);

app.post('/tasks', taskController.create);
app.get('/tasks', taskController.list);
app.use(errorHandler);

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
