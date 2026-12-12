import express from 'express';
import { fileURLToPath } from 'node:url';
import tasksRouter from './routes/tasks.js';
import { connectToDatabase } from './db.js';
import { logger } from './middleware/logger.js';
import { notFound, errorHandler } from './middleware/errors.js';

const app = express();
const PORT = process.env.PORT ?? 3000;

// Every request passes through these, top to bottom.
app.use(logger);
app.use(express.json());

// The task API answers programs with JSON.
app.use(express.static(fileURLToPath(new URL('./public/', import.meta.url))));
app.use('/api/tasks', tasksRouter);

// After the routes: nothing matched, or something failed.
app.use(notFound);
app.use(errorHandler);

try {
  await connectToDatabase(process.env.MONGODB_URI);
} catch (err) {
  console.error(err.message);
  process.exit(1);
}

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`To-Do API on http://localhost:${PORT}`);
});
