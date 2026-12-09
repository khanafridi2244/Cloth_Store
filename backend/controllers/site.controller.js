import SiteSettings from "../models/SiteSettings.model.js";
import Newsletter from "../models/Newsletter.model.js";
import ContactMessage from "../models/ContactMessage.model.js";
import Review from "../models/Review.model.js";

const getOrCreateSettings = async () => {
  let settings = await SiteSettings.findOne();
  if (!settings) {
    settings = await SiteSettings.create({});
  }
  return settings;
};

// GET /api/site
export const getPublicSiteData = async (req, res) => {
  try {
    const [settings, testimonials] = await Promise.all([
      getOrCreateSettings(),
      Review.find({ isApproved: true })
        .populate("product", "name slug")
        .sort({ rating: -1, createdAt: -1 })
        .limit(6),
    ]);
    res.json({
      storeName: settings.storeName,
      tagline: settings.tagline,
      banners: settings.banners.filter((b) => b.isActive),
      offers: settings.offers.filter((o) => o.isActive),
      contactInfo: settings.contactInfo,
      testimonials,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to load site settings", error: error.message });
  }
};

// GET /api/site/admin — admin full settings
export const getAdminSiteData = async (req, res) => {
  try {
    const [settings, reviews, subscribers, messages] = await Promise.all([
      getOrCreateSettings(),
      Review.find().populate("product", "name slug").sort({ createdAt: -1 }),
      Newsletter.find().sort({ createdAt: -1 }),
      ContactMessage.find().sort({ createdAt: -1 }),
    ]);
    res.json({ settings, reviews, subscribers, messages });
  } catch (error) {
    res.status(500).json({ message: "Failed to load admin site data", error: error.message });
  }
};

// PUT /api/site/admin/settings
export const updateSiteSettings = async (req, res) => {
  try {
    const settings = await getOrCreateSettings();
    const { storeName, tagline, banners, offers, contactInfo } = req.body;
    if (storeName !== undefined) settings.storeName = storeName;
    if (tagline !== undefined) settings.tagline = tagline;
    if (Array.isArray(banners)) settings.banners = banners;
    if (Array.isArray(offers)) settings.offers = offers;
    if (contactInfo) settings.contactInfo = { ...settings.contactInfo.toObject(), ...contactInfo };
    await settings.save();
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: "Failed to update site settings", error: error.message });
  }
};

// POST /api/site/newsletter
export const subscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !email.includes("@")) {
      return res.status(400).json({ message: "Please enter a valid email address" });
    }
    const normalized = email.toLowerCase().trim();
    const existing = await Newsletter.findOne({ email: normalized });
    if (existing) {
      return res.json({ message: "You are already subscribed to our textile journal!" });
    }
    await Newsletter.create({ email: normalized });
    res.status(201).json({ message: "Thank you for subscribing! Enjoy early access to seasonal collections." });
  } catch (error) {
    res.status(500).json({ message: "Subscription failed", error: error.message });
  }
};

// DELETE /api/site/admin/newsletter/:id
export const deleteSubscriber = async (req, res) => {
  try {
    await Newsletter.findByIdAndDelete(req.params.id);
    res.json({ message: "Subscriber removed" });
  } catch (error) {
    res.status(500).json({ message: "Failed to remove subscriber", error: error.message });
  }
};

// POST /api/site/contact
export const submitContactForm = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: "Name, email, and message are required" });
    }
    const created = await ContactMessage.create({ name, email, phone, subject, message });
    res.status(201).json({ message: "Your message has been received. Our team will respond shortly.", data: created });
  } catch (error) {
    res.status(500).json({ message: "Failed to send message", error: error.message });
  }
};

// PATCH /api/site/admin/reviews/:id
export const toggleReviewApproval = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: "Review not found" });
    review.isApproved = !review.isApproved;
    await review.save();
    res.json(review);
  } catch (error) {
    res.status(500).json({ message: "Failed to update review", error: error.message });
  }
};

// DELETE /api/site/admin/reviews/:id
export const deleteReview = async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ message: "Review deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete review", error: error.message });
  }
};
