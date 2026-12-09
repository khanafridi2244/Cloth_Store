import mongoose from "mongoose";

const colorVariantSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  hex: { type: String, default: "#2C1E16" },
  image: { type: String, default: "" },
});

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    sku: { type: String, default: "" },
    description: { type: String, required: true },
    category: { type: String, required: true, trim: true },
    subcategory: { type: String, default: "", trim: true },
    pricePerMeter: { type: Number, required: true, min: 0 },
    originalPricePerMeter: { type: Number, default: null },
    discountPercent: { type: Number, default: 0, min: 0, max: 95 },
    composition: { type: String, default: "100% Pure Textile" },
    qualityTexture: { type: String, default: "Smooth, breathable fine weave" },
    fabricWidth: { type: String, default: "54 inches (1.37 meters)" },
    season: {
      type: String,
      enum: ["Summer", "Winter", "All Season"],
      default: "All Season",
    },
    recommendedUses: { type: [String], default: ["Shalwar Kameez", "Dresses"] },
    designsPatterns: { type: [String], default: ["Solid / Plain"] },
    colors: { type: [colorVariantSchema], default: [] },
    images: { type: [String], default: [] },
    stockMeters: { type: Number, default: 100, min: 0 },
    minOrderMeters: { type: Number, default: 1, min: 0.5 },
    inStock: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    isSpecialOffer: { type: Boolean, default: false },
    salesCount: { type: Number, default: 0 },
    popularity: { type: Number, default: 0 },
    rating: { type: Number, default: 4.8 },
    numReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

productSchema.pre("save", function () {
  if (this.originalPricePerMeter && this.originalPricePerMeter > this.pricePerMeter) {
    this.discountPercent = Math.round(
      ((this.originalPricePerMeter - this.pricePerMeter) / this.originalPricePerMeter) * 100
    );
  } else {
    this.discountPercent = 0;
  }
  this.inStock = this.stockMeters > 0;
});

const Product = mongoose.model("Product", productSchema);
export default Product;
