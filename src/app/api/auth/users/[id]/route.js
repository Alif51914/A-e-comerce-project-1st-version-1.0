import { NextResponse } from "next/server";
import connectDB from "@/config/database";
import User from "@/models/User";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

// DELETE - ইউজার ডিলিট করুন
export async function DELETE(request, { params }) {
  try {
    // ⭐ params কে await করতে হবে
    const { id } = await params;

    console.log('🗑️ Deleting user ID:', id);

    // ডাটাবেসে কানেক্ট করুন
    await connectDB();

    // ✅ Cookie থেকে Token নিন (অ্যাডমিন চেক করার জন্য)
    const token = request.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json({ error: "Unauthorized - No token provided" }, { status: 401 });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      return NextResponse.json({ error: "Invalid or expired token" }, { status: 401 });
    }

    const userId = decoded.id || decoded.userId;

    if (!userId) {
      return NextResponse.json({ error: "Invalid token payload" }, { status: 401 });
    }

    // অ্যাডমিন চেক করুন
    const admin = await User.findById(userId);
    if (!admin || admin.role !== "admin") {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }

    // ইউজার খুঁজে বের করুন
    const user = await User.findById(id);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // অ্যাডমিন নিজেকে ডিলিট করতে পারবে না
    if (user.role === "admin") {
      return NextResponse.json({ error: "Cannot delete admin user" }, { status: 403 });
    }

    // ইউজার ডিলিট করুন
    await User.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "User deleted successfully",
      deletedId: id
    });

  } catch (error) {
    console.error("❌ Delete user error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}

// (অপশনাল) GET - একক ইউজার দেখুন
export async function GET(request, { params }) {
  try {
    // ⭐ params কে await করতে হবে
    const { id } = await params;

    console.log('📖 Getting user ID:', id);

    await connectDB();

    // টোকেন ভেরিফাই করুন
    const token = request.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const userId = decoded.id || decoded.userId;

    if (!userId) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const admin = await User.findById(userId);
    if (!admin || admin.role !== "admin") {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }

    const user = await User.findById(id).select("-password");
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: user
    });

  } catch (error) {
    console.error("Get user error:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}