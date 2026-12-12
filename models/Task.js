import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'A title is required'],
      trim: true,
      maxlength: [100, 'Title must be 100 characters or fewer'],
    },
    description: { type: String, trim: true },
    isCompleted: { type: Boolean, default: false },
    dueDate: { type: Date },
  },
  { timestamps: true },
);

// MongoDB supplies the unique _id for each task. Mongoose also exposes it
// as id. Timestamps keep createdAt and updatedAt up to date automatically.
export default mongoose.model('Task', taskSchema);
