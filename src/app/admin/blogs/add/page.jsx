"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import ImageUpload from "@/components/ImageUpload";

export default function AddBlogPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    image: "",
    category: "",
    author: "Admin",
    status: "published",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ ইমেজ আপলোড হ্যান্ডলার
  const handleImageUpload = (url) => {
    // console.log("✅ Image uploaded:", url);
    setFormData((prev) => ({ ...prev, image: url }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // ✅ Cookie auto send হবে, Token দরকার নেই
    const res = await fetch("/api/blogs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      router.push("/admin/blogs");
    } else {
      const errData = await res.json().catch(() => ({}));
      alert(errData.error || errData.message || "Failed to add blog");
    }
    setLoading(false);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#D4AF37] mb-6">Add New Blog</h1>
      <form onSubmit={handleSubmit} className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-6 max-w-2xl">
        <div className="mb-4">
          <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Title</label>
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
          <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Excerpt (Short Description)</label>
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
          <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Content (HTML)</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666] resize-none"
            rows="8"
            required
          />
        </div>

        {/* ✅ Image Upload Section */}
        <div className="mb-4">
          <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Blog Image</label>
          <ImageUpload
            onImageUpload={handleImageUpload}
            currentImage={formData.image}
            folder="blog"
          />
          {formData.image && (
            <div className="mt-2 p-2 bg-green-900/30 border border-green-800 rounded-lg">
              <p className="text-green-400 text-sm font-medium">✅ Image uploaded successfully!</p>
              <p className="text-[#888888] text-xs truncate mt-1">{formData.image}</p>
            </div>
          )}
          <input type="hidden" name="image" value={formData.image} />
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
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#D4AF37] text-[#0A0A0A] font-bold py-3 rounded-lg hover:bg-[#F4D03F] transition-all duration-300 disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add Blog"}
        </button>
      </form>
    </div>
  );
}