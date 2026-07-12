import { NextResponse } from "next/server";
import connectDB from "@/config/database";
import Product from "@/models/Product";
import Review from "@/models/Review";
import jwt from "jsonwebtoken";

// ✅ helper function for token verification
const verifyToken = (request) => {
  try {
    const token = request.cookies.get("token")?.value;
    if (!token) return null;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded;
  } catch (error) {
    return null;
  }
};

// POST - Review দেওয়া
export async function POST(request, { params }) {
  try {
    const { productId } = await params;

    // ✅ Cookie থেকে Token Verification
    const decoded = verifyToken(request);
    if (!decoded) {
      return NextResponse.json({ error: "Login করুন - Invalid or missing token" }, { status: 401 });
    }

    const { rating, comment } = await request.json();

    await connectDB();

    await Review.create({
      productId,
      userId: decoded.id,
      userName: decoded.name || "User",
      rating: Number(rating),
      comment,
    });

    const reviews = await Review.find({ productId }).sort({ createdAt: -1 });
    const totalReviews = reviews.length;
    const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews;

    await Product.findByIdAndUpdate(productId, { averageRating, totalReviews });

    return NextResponse.json({ success: true, data: { reviews, averageRating, totalReviews } });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// GET - Reviews পাওয়া
export async function GET(request, { params }) {
  try {
    const { productId } = await params;
    await connectDB();

    const reviews = await Review.find({ productId }).sort({ createdAt: -1 });
    const product = await Product.findById(productId).select("averageRating totalReviews");

    return NextResponse.json({
      success: true,
      data: {
        reviews,
        averageRating: product?.averageRating || 0,
        totalReviews: product?.totalReviews || 0,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PATCH - Admin Reply
export async function PATCH(request, { params }) {
  try {
    const { productId } = await params;

    // ✅ Cookie থেকে Token Verification
    const decoded = verifyToken(request);
    if (!decoded) {
      return NextResponse.json({ error: "Unauthorized - Invalid or missing token" }, { status: 401 });
    }

    // ✅ Check if user is admin
    if (decoded.role !== "admin") {
      return NextResponse.json({ error: "Forbidden - Admin only" }, { status: 403 });
    }

    const body = await request.json();
    const { reviewId, message } = body;

    if (!reviewId || !message) {
      return NextResponse.json(
        { error: "reviewId এবং message প্রয়োজন" },
        { status: 400 }
      );
    }

    await connectDB();

    const review = await Review.findByIdAndUpdate(
      reviewId,
      {
        adminReply: {
          message: message,
          repliedAt: new Date(),
        },
      },
      { new: true }
    );

    if (!review) {
      return NextResponse.json(
        { error: "Review পাওয়া যায়নি" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: review });
  } catch (error) {
    console.error("PATCH Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}