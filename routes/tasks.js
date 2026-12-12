import { Router } from 'express';
import { createTask, deleteTask, getTask, getTasks, updateTask } from '../controllers/tasks.js';
import { validateTask } from '../middleware/validateTask.js';

const router = Router();

router.get('/', getTasks);
router.get('/:id', getTask);
router.post('/', validateTask, createTask);
router.patch('/:id', validateTask, updateTask);
router.delete('/:id', deleteTask);

export default router;
