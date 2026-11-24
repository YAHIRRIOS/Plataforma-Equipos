import mongoose from "mongoose";
import { Schema } from "mongoose";

const MessageSchema = new Schema({
  sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  receiver: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: true },
  created_at: { type: Date, default: Date.now },
});

const Message = mongoose.model('PrivateMessage', MessageSchema);

export default Message;