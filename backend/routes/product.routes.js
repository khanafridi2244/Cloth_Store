import express from "express";
import {
  getProducts,
  getProductByIdOrSlug,
  createProduct,
  updateProduct,
  deleteProduct,
  addProductReview,
  uploadImages,
} from "../controllers/product.controller.js";
import { protectAdmin, optionalAuth } from "../middlewares/auth.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const router = express.Router();

router.get("/", getProducts);
router.post("/upload", protectAdmin, upload.array("images", 8), uploadImages);
router.get("/:idOrSlug", getProductByIdOrSlug);
router.post("/:id/reviews", optionalAuth, addProductReview);

router.post("/", protectAdmin, createProduct);
router.put("/:id", protectAdmin, updateProduct);
router.delete("/:id", protectAdmin, deleteProduct);

export default router;
