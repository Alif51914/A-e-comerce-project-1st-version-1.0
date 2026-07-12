"use client";
import { useState, useEffect } from "react";

export default function AdminDiscountsPage() {
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    applyTo: "all",
    categorySlug: "",
    discountType: "percentage",
    discountValue: "",
    startDate: "",
    endDate: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    // ✅ ডিফল্ট ক্যাটাগরি + API থেকে সব ক্যাটাগরি
    const defaultCategories = [
      { _id: "perfume", name: "Perfume", slug: "perfume" },
      { _id: "attar", name: "Attar", slug: "attar" },
    ];

    // ✅ Cookie auto send হবে, Token দরকার নেই
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        const apiCategories = data.success ? data.data || [] : [];

        // ডুপ্লিকেট রিমুভ
        const apiSlugs = new Set(apiCategories.map((c) => c.slug));
        const filteredDefaults = defaultCategories.filter(
          (c) => !apiSlugs.has(c.slug)
        );

        // সব একসাথে
        setCategories([...filteredDefaults, ...apiCategories]);
      })
      .catch(() => {
        // API ফেইল করলে শুধু ডিফল্ট দেখাবে
        setCategories(defaultCategories);
      });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage("");
    setError("");
  };

  const handleApplyDiscount = async () => {
    if (!form.discountValue || form.discountValue <= 0) {
      setError("ডিসকাউন্ট ভ্যালু দিন");
      return;
    }

    setLoading(true);
    setMessage("");
    setError("");

    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch("/api/products/bulk-discount", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          applyTo: form.applyTo,
          categorySlug: form.applyTo === "specific_category" ? form.categorySlug : undefined,
          discountType: form.discountType,
          discountValue: Number(form.discountValue),
          startDate: form.startDate || null,
          endDate: form.endDate || null,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(data.message);
      } else {
        setError(data.error || "কিছু সমস্যা হয়েছে");
      }
    } catch (err) {
      setError("নেটওয়ার্ক সমস্যা");
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveDiscount = async () => {
    if (!confirm("আপনি কি নিশ্চিত ডিসকাউন্ট সরাতে?")) return;

    setLoading(true);
    setMessage("");
    setError("");

    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch("/api/products/bulk-discount", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          applyTo: form.applyTo,
          categorySlug: form.applyTo === "specific_category" ? form.categorySlug : undefined,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(data.message);
      } else {
        setError(data.error || "কিছু সমস্যা হয়েছে");
      }
    } catch (err) {
      setError("নেটওয়ার্ক সমস্যা");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#D4AF37] mb-6">🏷️ Bulk Discount</h1>

      <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-6 max-w-2xl">
        {/* Apply To */}
        <div className="mb-4">
          <label className="block text-[#C0C0C0] font-medium mb-2 text-sm">
            ডিসকাউন্ট প্রযোজ্য হবে
          </label>
          <select
            name="applyTo"
            value={form.applyTo}
            onChange={handleChange}
            className="w-full p-3 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all"
          >
            <option value="all">সকল প্রোডাক্ট (All Products)</option>
            <option value="specific_category">নির্দিষ্ট ক্যাটাগরি (Specific Category)</option>
          </select>
        </div>

        {/* Category Select */}
        {form.applyTo === "specific_category" && (
          <div className="mb-4">
            <label className="block text-[#C0C0C0] font-medium mb-2 text-sm">
              ক্যাটাগরি সিলেক্ট করুন
            </label>
            <select
              name="categorySlug"
              value={form.categorySlug}
              onChange={handleChange}
              className="w-full p-3 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all"
              required
            >
              <option value="">-- ক্যাটাগরি বাছাই করুন --</option>
              {categories.map((cat) => (
                <option key={cat._id || cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Discount Type */}
        <div className="mb-4">
          <label className="block text-[#C0C0C0] font-medium mb-2 text-sm">
            ডিসকাউন্ট টাইপ
          </label>
          <select
            name="discountType"
            value={form.discountType}
            onChange={handleChange}
            className="w-full p-3 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all"
          >
            <option value="percentage">Percentage (%)</option>
            <option value="fixed">Fixed Amount (টাকা)</option>
          </select>
        </div>

        {/* Discount Value */}
        <div className="mb-4">
          <label className="block text-[#C0C0C0] font-medium mb-2 text-sm">
            ডিসকাউন্ট পরিমাণ
          </label>
          <input
            type="number"
            name="discountValue"
            value={form.discountValue}
            onChange={handleChange}
            placeholder={form.discountType === "percentage" ? "উ: ২০ (20% ছাড়)" : "উ: ১০০ (১০০ টাকা ছাড়)"}
            className="w-full p-3 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
            min="1"
          />
        </div>

        {/* Date Range */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-[#C0C0C0] font-medium mb-2 text-sm">
              শুরুর তারিখ (ঐচ্ছিক)
            </label>
            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              className="w-full p-3 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-[#C0C0C0] font-medium mb-2 text-sm">
              শেষের তারিখ (ঐচ্ছিক)
            </label>
            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              className="w-full p-3 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all"
            />
          </div>
        </div>

        {/* Message/Error */}
        {message && (
          <div className="bg-green-900/30 border border-green-800 text-green-400 px-4 py-3 rounded-lg mb-4 text-sm">
            ✅ {message}
          </div>
        )}
        {error && (
          <div className="bg-red-900/30 border border-red-800 text-red-400 px-4 py-3 rounded-lg mb-4 text-sm">
            ❌ {error}
          </div>
        )}

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleApplyDiscount}
            disabled={loading}
            className="flex-1 bg-[#D4AF37] text-[#0A0A0A] px-6 py-3 rounded-lg hover:bg-[#F4D03F] transition-all disabled:opacity-50 font-bold"
          >
            {loading ? "প্রয়োগ হচ্ছে..." : "✅ ডিসকাউন্ট প্রয়োগ করুন"}
          </button>
          <button
            onClick={handleRemoveDiscount}
            disabled={loading}
            className="flex-1 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-all disabled:opacity-50 font-semibold"
          >
            🗑️ ডিসকাউন্ট সরান
          </button>
        </div>
      </div>
    </div>
  );
}