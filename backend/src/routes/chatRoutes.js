import { Router } from "express";
import {
  createChatMessage,
  getChatMessages,
} from "../controllers/chatController.js";

const router = Router();

router.get("/", getChatMessages);
router.post("/", createChatMessage);

export default router;
