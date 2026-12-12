import mongoose from 'mongoose';

export async function connectToDatabase(uri) {
  // A clear message is more useful than a puzzling Mongoose error.
  if (!uri) {
    throw new Error('MONGODB_URI is not set: copy .env.example to .env');
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  } catch (err) {
    const message = err?.message ?? String(err);
    if (message.includes('ECONNREFUSED') || message.includes('Server selection timed out')) {
      throw new Error(
        'Cannot reach MongoDB. Start MongoDB Server, or set MONGODB_URI in .env to your MongoDB Atlas connection string.',
        { cause: err },
      );
    }
    throw err;
  }
  console.log(`Connected to MongoDB, database "${mongoose.connection.name}"`);
}
