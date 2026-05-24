import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    imageUrl: { type: String, required: true, trim: true },
    brand: { type: String, default: "Generic", trim: true },
    vehicleType: { type: String, default: "Commercial", trim: true },
    inStock: { type: Boolean, default: true },
    discountPercent: { type: Number, default: 0, min: 0, max: 90 },
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", productSchema);
