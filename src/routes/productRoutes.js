import { Router } from "express";

import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

import { validateProduct } from "../middleware/validateProduct.js";
import { validateId } from "../middleware/validateId.js";

const router = Router();

router.get("/", getAllProducts);
router.get("/:id", validateId, getProductById);
router.post("/", validateProduct, createProduct);
router.put("/:id",validateId, validateProduct, updateProduct);
router.delete("/:id",validateId, deleteProduct);

export default router;
