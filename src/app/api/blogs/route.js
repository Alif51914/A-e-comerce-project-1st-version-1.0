import connectDB from "@/config/database";
import Blog from "@/models/Blog";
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

export async function GET() {
  try {
    await connectDB();
    const blogs = await Blog.find({});
    return Response.json({ success: true, data: blogs });
  } catch (error) {
    console.error("❌ GET /api/blogs error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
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

    await connectDB();
    const body = await request.json();
    const blog = await Blog.create(body);
    return Response.json({ success: true, data: blog }, { status: 201 });
  } catch (error) {
    console.error("❌ POST /api/blogs error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}