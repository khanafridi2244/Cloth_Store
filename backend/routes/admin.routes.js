import express from "express";
import {
  loginAdmin,
  getDashboardStats,
  getCustomers,
  getCustomerOrders,
  toggleCustomerStatus,
} from "../controllers/admin.controller.js";
import { protectAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/login", loginAdmin);
router.get("/dashboard", protectAdmin, getDashboardStats);
router.get("/customers", protectAdmin, getCustomers);
router.get("/customers/:id/orders", protectAdmin, getCustomerOrders);
router.patch("/customers/:id/toggle", protectAdmin, toggleCustomerStatus);

export default router;
