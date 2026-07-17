import connectDB from "@/config/database";
import Product from "@/models/Product";
import Category from "@/models/Category";
import jwt from 'jsonwebtoken';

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
    const category = searchParams.get("category");
    const limit = parseInt(searchParams.get("limit")) || 10;

    let query = {};

    if (search) {
      query = {
        name: { $regex: search, $options: "i" }
      };
    }

    if (category) {
      query.category = category;
    }

    const products = await Product.find(query)
      .populate("category")
      .limit(limit)
      .lean();

    return Response.json({ success: true, data: products });
  } catch (error) {
    console.error("GET Products Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectDB();

    const decoded = verifyToken(request);
    if (!decoded) {
      return Response.json({ error: "Unauthorized - Invalid or missing token" }, { status: 401 });
    }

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