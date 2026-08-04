import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      required: true, // e.g. "Men", "Women", "Kids"
    },
    sizes: {
      type: [String], // e.g. ["S", "M", "L", "XL"]
      default: [],
    },
    colors: {
      type: [String],
      default: [],
    },
    images: {
      type: [String], // Cloudinary URLs
      required: true,
    },
    isNewArrival: {
      type: Boolean,
      default: true,
    },
    inStock: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;