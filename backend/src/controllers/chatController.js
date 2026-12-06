import { ChatMessage } from "../models/ChatMessage.js";
import { sendOwnerNotification } from "../services/notificationService.js";

export async function createChatMessage(req, res) {
  const chat = await ChatMessage.create(req.body);

  await sendOwnerNotification({
    subject: "New Chat Message - Shyam Enterprises",
    text: `Customer: ${chat.customerName}\nPhone: ${chat.phone}\nMessage: ${chat.message}`,
  });

  res.status(201).json(chat);
}

export async function getChatMessages(req, res) {
  const chats = await ChatMessage.find().sort({ createdAt: -1 }).limit(200);
  res.json(chats);
}

export async function replyChatMessage(req, res) {
  const { adminReply } = req.body;
  const chat = await ChatMessage.findByIdAndUpdate(
    req.params.id,
    { adminReply: adminReply || "", repliedAt: new Date() },
    { new: true, runValidators: true }
  );

  if (!chat) return res.status(404).json({ message: "Chat message not found" });
  res.json(chat);
}
