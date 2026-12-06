import mongoose from "mongoose";

const partRequestSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    trackingCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    customerName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    vehicleType: { type: String, required: true, trim: true },
    brand: { type: String, default: "", trim: true },
    partName: { type: String, required: true, trim: true },
    partNumber: { type: String, default: "", trim: true },
    quantity: { type: Number, default: 1, min: 1 },
    urgency: {
      type: String,
      enum: ["standard", "urgent"],
      default: "standard",
    },
    notes: { type: String, default: "", trim: true },
    status: {
      type: String,
      enum: ["pending", "sourcing", "available", "dispatched", "unavailable"],
      default: "pending",
    },
    etaNote: {
      type: String,
      default: "Request received. Our parts desk will update availability shortly.",
      trim: true,
    },
    quotedPrice: { type: Number, default: null, min: 0 },
  },
  { timestamps: true }
);

export const PartRequest = mongoose.model("PartRequest", partRequestSchema);
