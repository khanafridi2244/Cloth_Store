import express from "express";
import { loginAdmin } from "../controllers/admin.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/login", loginAdmin);

// Test route: only accessible with a valid token
router.get("/me", protect, (req, res) => {
  res.json(req.admin);
});

export default router;