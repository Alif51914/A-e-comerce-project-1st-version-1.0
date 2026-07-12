import connectDB from "@/config/database";
import Product from "@/models/Product";
import Category from "@/models/Category"; // ✅ populate কাজ করার জন্য দরকার
import jwt from 'jsonwebtoken';

// ✅ helper function for token verification (Cookie থেকে Token নেওয়ার জন্য আপডেট)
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

export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");

    let query = {};
    if (search) {
      query = {
        name: { $regex: search, $options: "i" }
      };
    }

    const products = await Product.find(query).populate("category");
    return Response.json({ success: true, data: products });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectDB();

    // ✅ Cookie থেকে Token Verification
    const decoded = verifyToken(request);
    if (!decoded) {
      return Response.json({ error: "Unauthorized - Invalid or missing token" }, { status: 401 });
    }

    // ✅ Check if user is admin
    if (decoded.role !== "admin") {
      return Response.json({ error: "Forbidden - Admin only" }, { status: 403 });
    }

    const body = await request.json();

    if (body.discountType && body.discountValue > 0) {
      if (body.discountType === "percentage") {
        body.discountPrice = body.price - (body.price * body.discountValue) / 100;
      } else if (body.discountType === "fixed") {
        body.discountPrice = body.price - body.discountValue;
      }
      if (body.discountPrice < 0) body.discountPrice = 0;
    }

    const product = await Product.create(body);
    return Response.json({ success: true, data: product }, { status: 201 });
  } catch (error) {
    console.error("FULL ERROR:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}