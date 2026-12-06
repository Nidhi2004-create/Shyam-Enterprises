import { Router } from "express";
import { getProducts } from "../controllers/productController.js";
import { getInquiries, updateInquiryStatus } from "../controllers/inquiryController.js";
import { getChatMessages, replyChatMessage } from "../controllers/chatController.js";
import {
  getAdminPartRequests,
  updatePartRequest,
} from "../controllers/partRequestController.js";
import { asyncHandler, requireAdminAuth } from "../middlewares.js";

const router = Router();

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username === process.env.ADMIN_USERNAME &&
    password === process.env.ADMIN_PASSWORD
  ) {
    return res.json({ token: process.env.ADMIN_TOKEN });
  }

  return res.status(401).json({ message: "Invalid credentials" });
});

router.get("/verify", requireAdminAuth, (req, res) => {
  res.json({ valid: true });
});

router.get("/products", requireAdminAuth, asyncHandler(getProducts));
router.get("/inquiries", requireAdminAuth, asyncHandler(getInquiries));
router.patch("/inquiries/:id", requireAdminAuth, asyncHandler(updateInquiryStatus));
router.get("/chats", requireAdminAuth, asyncHandler(getChatMessages));
router.patch("/chats/:id", requireAdminAuth, asyncHandler(replyChatMessage));
router.get("/part-requests", requireAdminAuth, asyncHandler(getAdminPartRequests));
router.patch("/part-requests/:id", requireAdminAuth, asyncHandler(updatePartRequest));

export default router;
