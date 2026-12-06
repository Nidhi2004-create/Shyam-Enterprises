import { Router } from "express";
import {
  getCustomerProfile,
  loginCustomer,
  registerCustomer,
} from "../controllers/authController.js";
import { asyncHandler, requireCustomerAuth } from "../middlewares.js";

const router = Router();

router.post("/register", asyncHandler(registerCustomer));
router.post("/login", asyncHandler(loginCustomer));
router.get("/me", requireCustomerAuth, asyncHandler(getCustomerProfile));

export default router;
