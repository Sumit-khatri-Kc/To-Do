const allowedFields = new Set(['title', 'description', 'isCompleted', 'dueDate']);

export function validateTask(req, res, next) {
  const body = req.body;
  const errors = [];

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'The request body must be a JSON object' });
  }

  for (const field of Object.keys(body)) {
    if (!allowedFields.has(field)) errors.push(`Unknown field: ${field}`);
  }

  if (req.method === 'POST' || Object.hasOwn(body, 'title')) {
    if (typeof body.title !== 'string' || body.title.trim().length === 0) {
      errors.push('A non-empty title is required');
    } else if (body.title.trim().length > 100) {
      errors.push('Title must be 100 characters or fewer');
    }
  }
  if (Object.hasOwn(body, 'description') && typeof body.description !== 'string') {
    errors.push('Description must be a string');
  }
  if (Object.hasOwn(body, 'isCompleted') && typeof body.isCompleted !== 'boolean') {
    errors.push('isCompleted must be true or false');
  }
  if (Object.hasOwn(body, 'dueDate') && body.dueDate !== null &&
      (typeof body.dueDate !== 'string' || Number.isNaN(Date.parse(body.dueDate)))) {
    errors.push('dueDate must be a valid date string or null');
  }
  if (req.method === 'PATCH' && Object.keys(body).length === 0) {
    errors.push('Send at least one task field to update');
  }

  if (errors.length) return res.status(400).json({ error: 'Task validation failed', details: errors });
  next();
}
