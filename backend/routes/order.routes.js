import express from "express";
import {
  createOrder,
  getMyOrders,
  trackOrder,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/order.controller.js";
import { protectUser, protectAdmin, optionalAuth } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", optionalAuth, createOrder);
router.get("/my-orders", protectUser, getMyOrders);
router.get("/track/:orderNumber", trackOrder);

router.get("/", protectAdmin, getAllOrders);
router.put("/:id/status", protectAdmin, updateOrderStatus);

export default router;
