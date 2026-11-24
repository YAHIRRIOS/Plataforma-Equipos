import mongoose from "mongoose";
import { Schema } from "mongoose";

const classSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String },
  image: { type: String, required: true }, // Ruta de la imagen,
  owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  code: { type: String, required: true, unique: true }, // código para unirse
  allow_student_announcements: { type: Boolean, default: false },
  students: [{ type: Schema.Types.ObjectId, ref: 'User' }], // usuarios inscritos
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

classSchema.pre('save', function (next) {
  if (this.isModified()) this.updated_at = Date.now();
  next();
});

const Class = mongoose.model('Class', classSchema);

export default Class;