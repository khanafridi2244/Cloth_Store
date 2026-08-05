import express from "express";
import { loginAdmin } from "../controllers/admin.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const router = express.Router();

router.post("/login", loginAdmin);
router.get("/me", protect, (req, res) => res.json(req.admin));

// Single image upload helper — used by the admin form
router.post("/upload", protect, upload.single("images"), (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  res.json({ url: req.file.path });
});

export default router;