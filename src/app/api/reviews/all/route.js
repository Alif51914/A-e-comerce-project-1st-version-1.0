import { NextResponse } from "next/server";
import connectDB from "@/config/database";
import Review from "@/models/Review";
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

// GET - সব Reviews আনা
export async function GET(request) {
  try {
    await connectDB();

    // ✅ Cookie থেকে Token Verification
    const decoded = verifyToken(request);
    if (!decoded) {
      return NextResponse.json({ error: "Unauthorized - Invalid or missing token" }, { status: 401 });
    }

    // ✅ Check if user is admin
    if (decoded.role !== "admin") {
      return NextResponse.json({ error: "Forbidden - Admin only" }, { status: 403 });
    }

    const reviews = await Review.find().sort({ createdAt: -1 });

    return NextResponse.json({ success: true, data: reviews });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}