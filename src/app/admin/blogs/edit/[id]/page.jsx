"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import ImageUpload from "@/components/ImageUpload";

export default function EditBlogPage() {
  const router = useRouter();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    excerpt: "",
    image: "",
    category: "",
    author: "Admin",
    status: "draft",
  });

  useEffect(() => {
    if (id) {
      fetchBlog();
    }
  }, [id]);

  const fetchBlog = async () => {
    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch(`/api/blogs/${id}`);
      const data = await res.json();
      if (data.success) {
        setFormData({
          title: data.data.title || "",
          content: data.data.content || "",
          excerpt: data.data.excerpt || "",
          image: data.data.image || "",
          category: data.data.category || "",
          author: data.data.author || "Admin",
          status: data.data.status || "draft",
        });
      } else {
        alert("Blog not found!");
        router.push("/admin/blogs");
      }
    } catch (error) {
      console.error("Error fetching blog:", error);
    } finally {
      setFetchLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (url) => {
    // console.log("✅ Image uploaded:", url);
    setFormData((prev) => ({ ...prev, image: url }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // ✅ Cookie auto send হবে, Token দরকার নেই
    try {
      const res = await fetch(`/api/blogs/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push("/admin/blogs");
      } else {
        const errorData = await res.json();
        alert(errorData.error || "Failed to update blog");
      }
    } catch (error) {
      console.error("Error updating blog:", error);
      alert("Failed to update blog");
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block w-10 h-10 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-3"></div>
          <p className="text-[#888888]">Loading blog...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#D4AF37] mb-6">Edit Blog</h1>
      <form onSubmit={handleSubmit} className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-6 max-w-2xl">
        <div className="mb-4">
          <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Excerpt (Short Description) *</label>
          <input
            type="text"
            name="excerpt"
            value={formData.excerpt}
            onChange={handleChange}
            className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Content (HTML) *</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666] resize-none"
            rows="8"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Blog Image *</label>
          <ImageUpload
            onImageUpload={handleImageUpload}
            currentImage={formData.image}
            folder="blog"
          />
          {formData.image && (
            <div className="mt-2 p-2 bg-green-900/30 border border-green-800 rounded-lg">
              <p className="text-green-400 text-sm font-medium">✅ Image ready!</p>
              <p className="text-[#888888] text-xs truncate mt-1">{formData.image}</p>
            </div>
          )}
          <input type="hidden" name="image" value={formData.image} required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="mb-4">
            <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
              placeholder="e.g., আতর, পারফিউম"
            />
          </div>

          <div className="mb-4">
            <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Author</label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-[#D4AF37] text-[#0A0A0A] font-bold py-3 rounded-lg hover:bg-[#F4D03F] transition-all duration-300 disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Blog"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/admin/blogs")}
            className="flex-1 bg-[#242424] text-[#C0C0C0] py-3 rounded-lg hover:bg-[#333333] transition-all duration-300 border border-[#333333]"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}