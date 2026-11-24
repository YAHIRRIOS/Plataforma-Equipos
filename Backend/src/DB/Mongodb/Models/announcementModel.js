import mongoose from "mongoose";
import { Schema } from "mongoose";

const announcementSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  class: { type: Schema.Types.ObjectId, ref: 'Class', required: true },
  created_by: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  files: [{ type: String }],
  comments: [{
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    message: String,
    created_at: { type: Date, default: Date.now },
  }],
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

announcementSchema.pre('save', function(next) {
  if (this.isModified()) this.updated_at = Date.now();
  next();
});

const Announcement = mongoose.model('Announcement', announcementSchema);

export default Announcement;