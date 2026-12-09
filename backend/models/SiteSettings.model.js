import mongoose from "mongoose";

const bannerSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subtitle: { type: String, default: "" },
  badge: { type: String, default: "New Collection" },
  ctaText: { type: String, default: "Explore Fabrics" },
  ctaLink: { type: String, default: "/shop" },
  image: { type: String, required: true },
  isActive: { type: Boolean, default: true },
});

const offerSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  code: { type: String, default: "" },
  discountText: { type: String, default: "Up to 20% Off" },
  badge: { type: String, default: "Limited Offer" },
  link: { type: String, default: "/shop?specialOffer=true" },
  isActive: { type: Boolean, default: true },
});

const siteSettingsSchema = new mongoose.Schema(
  {
    storeName: { type: String, default: "Zari & Loom Textile House" },
    tagline: { type: String, default: "Finest Unstitched Pakistani & Imported Fabrics Since 1988" },
    banners: { type: [bannerSchema], default: [] },
    offers: { type: [offerSchema], default: [] },
    contactInfo: {
      address: {
        type: String,
        default: "Plot 14-B, Tariq Road Cloth Market, PECHS Block 2, Karachi, Pakistan",
      },
      phone: { type: String, default: "+92 21 3453 8890" },
      whatsapp: { type: String, default: "+92 300 824 5590" },
      email: { type: String, default: "care@zariandloom.pk" },
      hours: { type: String, default: "Mon – Sat: 10:00 AM – 9:30 PM | Sun: 2:00 PM – 8:00 PM" },
      googleMapsEmbedUrl: {
        type: String,
        default:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.634!2d67.0583!3d24.8732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e9f!2sTariq%20Road%20Karachi!5e0!3m2!1sen!2spk!4v1700000000000",
      },
    },
  },
  { timestamps: true }
);

const SiteSettings = mongoose.model("SiteSettings", siteSettingsSchema);
export default SiteSettings;
