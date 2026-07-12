import { NextResponse } from "next/server";
import connectDB from "@/config/database";
import Order from "@/models/Order";
import jwt from 'jsonwebtoken';

// ✅ helper function for token verification (Cookie থেকে Token নেওয়ার জন্য)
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

// ✅ GET - সব অর্ডার দেখা (শুধুমাত্র Admin এর জন্য - Admin Panel এ ব্যবহৃত হয়)
export async function GET(request) {
  try {
    await connectDB();

    const decoded = verifyToken(request);
    if (!decoded) {
      return NextResponse.json({ error: "Unauthorized - Invalid or missing token" }, { status: 401 });
    }

    if (decoded.role !== "admin") {
      return NextResponse.json({ error: "Forbidden - Admin only" }, { status: 403 });
    }

    const orders = await Order.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: orders });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// ✅ POST - নতুন অর্ডার তৈরি করা (যেকোনো customer করতে পারবে, admin restriction লাগবে না)
export async function POST(request) {
  try {
    await connectDB();

    // ✅ Token থাকলে user কে identify করো, কিন্তু না থাকলেও block করবে না
    // (guest checkout এর জন্য flexible রাখা হলো, কিন্তু logged-in হলে userId সেভ হবে)
    const decoded = verifyToken(request);

    const body = await request.json();

    // ✅ Login করা থাকলে userId attach করে দাও, যাতে profile page এ order দেখা যায়
    const orderData = {
      ...body,
      userId: decoded?.id || null,
    };

    const order = await Order.create(orderData);
    return NextResponse.json({ success: true, data: order }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}