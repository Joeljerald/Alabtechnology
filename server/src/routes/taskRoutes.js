import { Router } from 'express';
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  getTaskSummary,
  updateTask,
} from '../controllers/taskController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { validateBody, validateQuery } from '../middleware/validate.js';
import {
  createTaskSchema,
  taskQuerySchema,
  updateTaskSchema,
} from '../validators/taskValidator.js';

const router = Router();

router.use(authenticate);

router.get('/summary', getTaskSummary);
router.get('/', validateQuery(taskQuerySchema), getTasks);
router.get('/:id', getTaskById);
router.post('/', validateBody(createTaskSchema), createTask);
router.patch('/:id', validateBody(updateTaskSchema), updateTask);
router.delete('/:id', deleteTask);

export default router;
