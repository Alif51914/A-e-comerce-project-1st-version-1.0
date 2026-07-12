import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  // ✅ কোন user এই অর্ডার করেছে সেটা track করার জন্য
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  customerName: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  items: [
    {
      productId: { type: String },
      name: { type: String, required: true },
      price: { type: Number, required: true },
      quantity: { type: Number, required: true },
      image: { type: String },
    }
  ],
  subtotal: { type: Number, required: true },
  deliveryCharge: { type: Number, default: 60 },
  discountAmount: { type: Number, default: 0 },
  totalAmount: { type: Number, required: true },
  paymentMethod: { type: String, default: "Cash on Delivery" },
  status: {
    type: String,
    enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
    default: "pending"
  },
  note: { type: String },
  // Coupon fields
  couponCode: { type: String, default: null },
  couponDiscount: { type: Number, default: 0 },
}, { timestamps: true });

const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);
export default Order;