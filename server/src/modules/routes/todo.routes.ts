import {Router} from 'express'
import { TodoController } from '../controllers/todo.controller.js';


const router = Router();
const controller = new TodoController();

router.post('/todos', controller.create.bind(controller))
router.delete('/todos/:id', controller.delete.bind(controller))
router.get('/todos/:id', controller.getTask.bind(controller))
router.get('/todos', controller.getAllTasks.bind(controller))
router.put('/todos/:id', controller.updateTask.bind(controller))
export default router;
