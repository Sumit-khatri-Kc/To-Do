import mongoose from 'mongoose';
import Task from '../models/Task.js';

function sendNotFound(res, id) {
  return res.status(404).json({ error: `No task with id ${id}` });
}

export async function getTasks(req, res) {
  const filter = {};
  if (req.query.completed !== undefined) {
    if (!['true', 'false'].includes(req.query.completed)) {
      return res.status(400).json({ error: 'completed must be true or false' });
    }
    filter.isCompleted = req.query.completed === 'true';
  }
  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.status(200).json(tasks);
}

export async function getTask(req, res) {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) return sendNotFound(res, id);

  const task = await Task.findById(id);
  if (!task) return sendNotFound(res, id);
  res.status(200).json(task);
}

export async function createTask(req, res) {
  const task = await Task.create(req.body ?? {});
  res.status(201).location(`/api/tasks/${task.id}`).json(task);
}

export async function updateTask(req, res) {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) return sendNotFound(res, id);

  const task = await Task.findByIdAndUpdate(id, req.body ?? {}, {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!task) return sendNotFound(res, id);
  res.status(200).json(task);
}

export async function deleteTask(req, res) {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) return sendNotFound(res, id);

  const task = await Task.findByIdAndDelete(id);
  if (!task) return sendNotFound(res, id);
  res.status(204).end();
}
