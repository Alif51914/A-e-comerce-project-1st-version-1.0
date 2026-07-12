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

// GET - একটি ব্লগ দেখা
export async function GET(request, { params }) {
  try {
    await connectDB();
    const { id } = await params;

    // আইডি দিয়ে খোঁজা (Mongoose _id)
    const blog = await Blog.findById(id);

    if (!blog) {
      return Response.json({ error: "Blog not found" }, { status: 404 });
    }

    // ফ্রন্টএন্ডের ফরম্যাটে কনভার্ট
    const formattedBlog = {
      id: 1,
      title: blog.title,
      image: blog.image,
      excerpt: blog.excerpt,
      content: blog.content,
      date: new Date(blog.createdAt).toLocaleDateString("bn-BD", {
        year: "numeric",
        month: "long",
        day: "numeric"
      }),
      author: blog.author,
      category: blog.category,
      _id: blog._id
    };

    return Response.json({ success: true, data: formattedBlog });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// PUT - ব্লগ আপডেট (অ্যাডমিন)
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

    await connectDB();
    const { id } = await params;
    const body = await request.json();
    const blog = await Blog.findByIdAndUpdate(id, body, { new: true });
    if (!blog) {
      return Response.json({ error: "Blog not found" }, { status: 404 });
    }
    return Response.json({ success: true, data: blog });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// DELETE - ব্লগ ডিলিট (অ্যাডমিন)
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

    await connectDB();
    const { id } = await params;
    const blog = await Blog.findByIdAndDelete(id);
    if (!blog) {
      return Response.json({ error: "Blog not found" }, { status: 404 });
    }
    return Response.json({ success: true, message: "Blog deleted" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}