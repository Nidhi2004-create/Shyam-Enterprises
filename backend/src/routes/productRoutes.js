import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../controllers/productController.js";
import { requireAdminAuth } from "../middlewares.js";

const router = Router();

router.get("/", getProducts);
router.post("/", requireAdminAuth, createProduct);
router.put("/:id", requireAdminAuth, updateProduct);
router.delete("/:id", requireAdminAuth, deleteProduct);

export default router;
