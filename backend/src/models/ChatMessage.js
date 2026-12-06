import mongoose from "mongoose";

const chatMessageSchema = new mongoose.Schema(
  {
    customerName: { type: String, default: "Guest", trim: true },
    phone: { type: String, default: "", trim: true },
    message: { type: String, required: true, trim: true },
    adminReply: { type: String, default: "", trim: true },
    repliedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const ChatMessage = mongoose.model("ChatMessage", chatMessageSchema);
