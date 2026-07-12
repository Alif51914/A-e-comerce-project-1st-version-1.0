import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  userId: { type: String, required: true },
  userName: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  adminReply: {
    message: { type: String, default: null },
    repliedAt: { type: Date, default: null },
  },
}, { timestamps: true });

export default mongoose.models.Review || mongoose.model("Review", reviewSchema);