import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
    },
    images: {
      type: [String],
      default: [],
    },
    stock: {
      type: Number,
      default: 0,
      min: [0, "Stock cannot be negative"],
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    averageRating: {
      type: Number,
      default: 0,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
    // ✅ Discount Fields (নতুন)
    discountType: {
      type: String,
      enum: ["percentage", "fixed", null],
      default: null,
    },
    discountValue: {
      type: Number,
      default: 0,
    },
    discountPrice: {
      type: Number,
      default: null,
    },
    discountStartDate: {
      type: Date,
      default: null,
    },
    discountEndDate: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

// ✅ Pre-save hook: অটো discountPrice ক্যালকুলেট
productSchema.pre("save", function () {
  if (this.discountType && this.discountValue > 0) {
    if (this.discountType === "percentage") {
      this.discountPrice = this.price - (this.price * this.discountValue) / 100;
    } else if (this.discountType === "fixed") {
      this.discountPrice = this.price - this.discountValue;
    }
    if (this.discountPrice < 0) this.discountPrice = 0;
  } else {
    this.discountPrice = null;
  }
});

// ✅ Pre-findOneAndUpdate hook: আপডেটের সময়ও discountPrice ক্যালকুলেট
productSchema.pre("findOneAndUpdate", function (next) {
  const update = this.getUpdate();
  if (update.discountType && update.discountValue > 0) {
    // এখানে price দরকার, তাই findOne করে নেই
    if (update.price) {
      if (update.discountType === "percentage") {
        update.discountPrice = update.price - (update.price * update.discountValue) / 100;
      } else if (update.discountType === "fixed") {
        update.discountPrice = update.price - update.discountValue;
      }
      if (update.discountPrice < 0) update.discountPrice = 0;
    }
  } else if (update.discountType === null || update.discountValue === 0) {
    update.discountPrice = null;
  }
  next();
});

export default mongoose.models.Product || mongoose.model("Product", productSchema);