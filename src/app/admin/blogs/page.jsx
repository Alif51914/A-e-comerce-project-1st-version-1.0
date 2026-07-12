"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch("/api/blogs");
      const data = await res.json();
      if (data.success) {
        setBlogs(data.data);
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteBlog = async (id) => {
    if (confirm("Are you sure you want to delete this blog?")) {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      await fetch(`/api/blogs/${id}`, {
        method: "DELETE",
      });
      fetchBlogs();
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block w-10 h-10 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-3"></div>
          <p className="text-[#888888]">Loading blogs...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold text-[#D4AF37]">Blogs</h1>
<Link
  href="/admin/blogs/add"
  className="bg-[#D4AF37] px-6 py-2.5 rounded-lg hover:bg-[#F4D03F] transition-all font-bold text-sm"
  style={{ color: '#000000' }}
>
  + Add Blog
</Link>
      </div>

      {blogs.length === 0 ? (
        <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-8 text-center text-[#888888]">
          <p className="text-lg mb-2">No blogs found.</p>
          <p className="text-sm">Click "Add Blog" to create one.</p>
        </div>
      ) : (
        <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-[#242424]">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Image</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Title</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Category</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#333333]">
                {blogs.map((blog) => (
                  <tr key={blog._id} className="hover:bg-[#242424] transition-colors">
                    <td className="px-4 py-3">
                      <img
                        src={blog.image || "/images/logo3.png"}
                        alt={blog.title}
                        className="w-12 h-12 object-cover rounded-lg border border-[#333333]"
                      />
                    </td>
                    <td className="px-4 py-3 text-[#C0C0C0] text-sm font-medium">{blog.title}</td>
                    <td className="px-4 py-3">
                      <span className="text-[#888888] text-sm capitalize">{blog.category || "—"}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        blog.status === "published"
                          ? "bg-green-900/30 text-green-400 border border-green-900"
                          : "bg-yellow-900/30 text-yellow-400 border border-yellow-900"
                      }`}>
                        {blog.status || "draft"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/admin/blogs/edit/${blog._id}`}
                          className="text-[#D4AF37] hover:text-[#F4D03F] transition-colors text-sm font-medium"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => deleteBlog(blog._id)}
                          className="text-red-400 hover:text-red-300 transition-colors text-sm font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}