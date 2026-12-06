import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../controllers/productController.js";
import { asyncHandler, requireAdminAuth } from "../middlewares.js";

const router = Router();

router.get("/", asyncHandler(getProducts));
router.post("/", requireAdminAuth, asyncHandler(createProduct));
router.put("/:id", requireAdminAuth, asyncHandler(updateProduct));
router.delete("/:id", requireAdminAuth, asyncHandler(deleteProduct));

export default router;
