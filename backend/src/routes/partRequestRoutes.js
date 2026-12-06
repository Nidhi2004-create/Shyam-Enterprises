import { Router } from "express";
import {
  createPartRequest,
  trackPartRequests,
} from "../controllers/partRequestController.js";
import { asyncHandler, optionalCustomerAuth } from "../middlewares.js";

const router = Router();

router.get("/track", asyncHandler(trackPartRequests));
router.post("/", optionalCustomerAuth, asyncHandler(createPartRequest));

export default router;
