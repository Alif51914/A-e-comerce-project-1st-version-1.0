import { NextResponse } from "next/server";
import connectDB from "@/config/database";
import Coupon from "@/models/Coupon";
import jwt from 'jsonwebtoken';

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

// GET - সব কুপন লিস্ট
export async function GET() {
  try {
    await connectDB();
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: coupons });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - নতুন কুপন তৈরি
export async function POST(request) {
  try {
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
    await connectDB();

    const {
      code,
      discountType,
      discountValue,
      minOrderAmount,
      maxUses,
      expiryDate,
      applyTo,
      productIds,
      categoryIds,
    } = body;

    // Validation
    if (!code || !discountType || !discountValue || !expiryDate || !applyTo) {
      return NextResponse.json(
        { error: "প্রয়োজনীয় তথ্য পূরণ করুন" },
        { status: 400 }
      );
    }

    // Check duplicate
    const existing = await Coupon.findOne({ code: code.toUpperCase() });
    if (existing) {
      return NextResponse.json(
        { error: "এই কুপন কোড আগে থেকেই আছে" },
        { status: 400 }
      );
    }

    const coupon = await Coupon.create({
      code: code.toUpperCase(),
      discountType,
      discountValue,
      minOrderAmount: minOrderAmount || 0,
      maxUses: maxUses || null,
      expiryDate,
      applyTo,
      productIds: applyTo === "specific_products" ? productIds : [],
      categoryIds: applyTo === "specific_categories" ? categoryIds : [],
    });

    return NextResponse.json(
      { success: true, data: coupon },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}