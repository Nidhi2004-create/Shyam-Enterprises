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
