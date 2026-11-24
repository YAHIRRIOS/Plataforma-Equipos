import mongoose from "mongoose";
import { Schema } from "mongoose";

const taskSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  files: [{ type: String }], // URLs o paths de archivos
  class: { type: Schema.Types.ObjectId, ref: 'Class', required: true },
  created_by: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  due_date: { type: Date, required: true },
  comments: [{
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    message: String,
    created_at: { type: Date, default: Date.now },
  }],
  is_closed: { type: Boolean, default: false },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

taskSchema.pre('save', function(next) {
  if (this.isModified()) this.updated_at = Date.now();
  next();
});

const Task = mongoose.model('Task', taskSchema);

export default Task;