import { NextResponse } from "next/server";
import connectDB from "@/config/database";
import User from "@/models/User";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

// ✅ helper function for token verification
const verifyToken = (request) => {
  try {
    const token = request.cookies.get("token")?.value;
    if (!token) return null;
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded;
  } catch (error) {
    return null;
  }
};

// Wishlist পাওয়া
export async function GET(request) {
  try {
    // ✅ Cookie থেকে Token Verification
    const decoded = verifyToken(request);
    if (!decoded) {
      return NextResponse.json({ success: true, data: [] });
    }

    await connectDB();

    const userId = decoded.id || decoded.userId;
    if (!userId) {
      return NextResponse.json({ success: true, data: [] });
    }

    const user = await User.findById(userId).select("wishlist").lean();

    if (!user) {
      return NextResponse.json({ success: true, data: [] });
    }

    // Ensure wishlist is an array
    const wishlist = Array.isArray(user.wishlist) ? user.wishlist : [];

    return NextResponse.json({ success: true, data: wishlist });

  } catch (error) {
    console.error("Wishlist GET error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}

// Wishlist এ add/remove করা
export async function POST(request) {
  try {
    // ✅ Cookie থেকে Token Verification
    const decoded = verifyToken(request);
    if (!decoded) {
      return NextResponse.json({ error: "Unauthorized - Invalid or missing token" }, { status: 401 });
    }

    const { productId } = await request.json();
    await connectDB();

    const userId = decoded.id || decoded.userId;
    const user = await User.findById(userId);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Initialize wishlist if it doesn't exist
    if (!user.wishlist) {
      user.wishlist = [];
    }

    // Check if product exists
    const productObjectId = new mongoose.Types.ObjectId(productId);
    const wishlist = user.wishlist || [];

    // আগে থাকলে remove, না থাকলে add
    const index = wishlist.findIndex(id => id.toString() === productId);
    if (index > -1) {
      wishlist.splice(index, 1);
    } else {
      wishlist.push(productObjectId);
    }

    user.wishlist = wishlist;
    await user.save();

    return NextResponse.json({ success: true, data: wishlist });

  } catch (error) {
    console.error("Wishlist POST error:", error);
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}