import { Router } from "express";
import {
  createChatMessage,
  getChatMessages,
} from "../controllers/chatController.js";
import { asyncHandler, requireAdminAuth } from "../middlewares.js";

const router = Router();

router.get("/", requireAdminAuth, asyncHandler(getChatMessages));
router.post("/", asyncHandler(createChatMessage));

export default router;
