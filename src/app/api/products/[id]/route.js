import { ObjectId } from "mongodb";
import connectDB from "@/config/database";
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

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const conn = await connectDB();
    const db = conn.connection.db;
    const product = await db.collection("products").findOne({ _id: new ObjectId(id) });

    if (!product) {
      return Response.json({ error: "Product not found" }, { status: 404 });
    }
    return Response.json({ success: true, data: product });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    // ✅ Cookie থেকে Token Verification
    const decoded = verifyToken(request);
    if (!decoded) {
      return Response.json({ error: "Unauthorized - Invalid or missing token" }, { status: 401 });
    }

    // ✅ Check if user is admin
    if (decoded.role !== "admin") {
      return Response.json({ error: "Forbidden - Admin only" }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();

    const conn = await connectDB();
    const db = conn.connection.db;

    // ✅ Discount price calculate
    let discountPrice = null;
    if (body.discountType && body.discountValue > 0) {
      if (body.discountType === "percentage") {
        discountPrice = body.price - (body.price * body.discountValue) / 100;
      } else if (body.discountType === "fixed") {
        discountPrice = body.price - body.discountValue;
      }
      if (discountPrice < 0) discountPrice = 0;
    }

    // ✅ category কে ObjectId এ convert করা
    let categoryId = body.category;
    try {
      if (body.category && body.category.length === 24) {
        categoryId = new ObjectId(body.category);
      }
    } catch {
      categoryId = body.category;
    }

    const updateData = {
      name: body.name,
      price: body.price,
      category: categoryId,
      description: body.description,
      images: body.images || [],
      stock: body.stock,
      variants: body.variants || [],
      discountType: body.discountType || null,
      discountValue: body.discountValue || 0,
      discountPrice: discountPrice,
      discountStartDate: body.discountStartDate ? new Date(body.discountStartDate) : null,
      discountEndDate: body.discountEndDate ? new Date(body.discountEndDate) : null,
      updatedAt: new Date()
    };

    const result = await db.collection("products").updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return Response.json({ error: "Product not found" }, { status: 404 });
    }

    const updatedProduct = await db.collection("products").findOne({ _id: new ObjectId(id) });
    return Response.json({ success: true, data: updatedProduct });
  } catch (error) {
    console.error("PUT Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    // ✅ Cookie থেকে Token Verification
    const decoded = verifyToken(request);
    if (!decoded) {
      return Response.json({ error: "Unauthorized - Invalid or missing token" }, { status: 401 });
    }

    // ✅ Check if user is admin
    if (decoded.role !== "admin") {
      return Response.json({ error: "Forbidden - Admin only" }, { status: 403 });
    }

    const { id } = await params;
    const conn = await connectDB();
    const db = conn.connection.db;

    const result = await db.collection("products").deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return Response.json({ error: "Product not found" }, { status: 404 });
    }
    return Response.json({ success: true, message: "Product deleted" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}