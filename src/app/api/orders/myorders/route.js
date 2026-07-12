import { NextResponse } from "next/server";
import connectDB from "@/config/database";
import Order from "@/models/Order";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

export async function GET(request) {
  try {
    // ✅ Cookie থেকে Token নিন (Authorization header এর বদলে)
    const token = request.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json({ error: "Unauthorized - No token provided" }, { status: 401 });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    await connectDB();

    const orders = await Order.find({ userId: decoded.id }).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: orders });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}