import express from "express";
import {
  getPublicSiteData,
  getAdminSiteData,
  updateSiteSettings,
  subscribeNewsletter,
  deleteSubscriber,
  submitContactForm,
  toggleReviewApproval,
  deleteReview,
} from "../controllers/site.controller.js";
import { protectAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", getPublicSiteData);
router.post("/newsletter", subscribeNewsletter);
router.post("/contact", submitContactForm);

router.get("/admin", protectAdmin, getAdminSiteData);
router.put("/admin/settings", protectAdmin, updateSiteSettings);
router.delete("/admin/newsletter/:id", protectAdmin, deleteSubscriber);
router.patch("/admin/reviews/:id", protectAdmin, toggleReviewApproval);
router.delete("/admin/reviews/:id", protectAdmin, deleteReview);

export default router;
