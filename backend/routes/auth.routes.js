import express from "express";
import {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  addAddress,
  deleteAddress,
  toggleWishlist,
  forgotPassword,
  resetPassword,
} from "../controllers/auth.controller.js";
import { protectUser } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

router.get("/profile", protectUser, getProfile);
router.put("/profile", protectUser, updateProfile);
router.post("/addresses", protectUser, addAddress);
router.delete("/addresses/:addressId", protectUser, deleteAddress);
router.post("/wishlist/:productId", protectUser, toggleWishlist);

export default router;
