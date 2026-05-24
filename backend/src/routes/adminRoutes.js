import { Router } from "express";
import { getProducts } from "../controllers/productController.js";
import { getInquiries } from "../controllers/inquiryController.js";
import { getChatMessages } from "../controllers/chatController.js";
import { requireAdminAuth } from "../middlewares.js";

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

router.get("/products", requireAdminAuth, getProducts);
router.get("/inquiries", requireAdminAuth, getInquiries);
router.get("/chats", requireAdminAuth, getChatMessages);

export default router;
