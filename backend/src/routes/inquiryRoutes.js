import { Router } from "express";
import {
  createInquiry,
  getInquiries,
} from "../controllers/inquiryController.js";
import {
  asyncHandler,
  optionalCustomerAuth,
  requireAdminAuth,
} from "../middlewares.js";

const router = Router();

router.get("/", requireAdminAuth, asyncHandler(getInquiries));
router.post("/", optionalCustomerAuth, asyncHandler(createInquiry));

export default router;
