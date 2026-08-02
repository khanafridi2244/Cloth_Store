import mongoose from "mongoose";
import dotenv from "dotenv";
import Admin from "../models/Admin.model.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB...");

    const existing = await Admin.findOne({ email: "owner@brothersclothes.com" });
    if (existing) {
      console.log("Admin already exists. No changes made.");
      process.exit();
    }

    const admin = await Admin.create({
      name: "Store Owner",
      email: "owner@brothersclothes.com",
      password: "changeme123", // will be hashed automatically before saving
    });

    console.log("Admin created:", admin.email);
    process.exit();
  } catch (error) {
    console.error("Error seeding admin:", error.message);
    process.exit(1);
  }
};

seedAdmin();