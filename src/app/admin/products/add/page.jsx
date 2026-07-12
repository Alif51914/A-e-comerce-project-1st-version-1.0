"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ImageUpload from "@/components/ImageUpload";

export default function AddProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [variants, setVariants] = useState([]);
  const [currentVariant, setCurrentVariant] = useState({ size: "", price: "", stock: "" });
  const [hasVariants, setHasVariants] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: "",
    stock: "",
    discountType: "",
    discountValue: "",
    discountStartDate: "",
    discountEndDate: "",
  });

  // ক্যাটাগরি API থেকে লোড করুন (Cookie auto send)
  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        const dbCategories = data.success ? (data.data || []) : [];
        setCategories(dbCategories);
      })
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (url) => {
    // console.log("✅ Image uploaded:", url);
    setFormData((prev) => ({ ...prev, image: url }));
  };

  const addVariant = () => {
    if (currentVariant.size && currentVariant.price) {
      setVariants([
        ...variants,
        {
          size: currentVariant.size,
          price: Number(currentVariant.price),
          stock: Number(currentVariant.stock) || 0,
        },
      ]);
      setCurrentVariant({ size: "", price: "", stock: "" });
    }
  };

  const removeVariant = (index) => {
    setVariants(variants.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // ✅ Cookie auto send হবে, Token দরকার নেই
    const submitData = {
      name: formData.name,
      category: formData.category,
      description: formData.description,
      images: formData.image ? [formData.image] : [],
    };

    if (hasVariants && variants.length > 0) {
      submitData.variants = variants;
      submitData.price = variants[0]?.price || 0;
      submitData.stock = variants.reduce((sum, v) => sum + v.stock, 0);
    } else {
      submitData.price = Number(formData.price);
      submitData.stock = Number(formData.stock);
    }

    if (formData.discountType && formData.discountValue) {
      submitData.discountType = formData.discountType;
      submitData.discountValue = Number(formData.discountValue);
      submitData.discountStartDate = formData.discountStartDate || null;
      submitData.discountEndDate = formData.discountEndDate || null;
    } else {
      submitData.discountType = null;
      submitData.discountValue = 0;
    }

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitData),
      });

      if (res.ok) {
        router.push("/admin/products");
      } else {
        const errData = await res.json().catch(() => ({}));
        alert(errData.error || errData.message || "Failed to add product");
      }
    } catch (err) {
      console.error("Add product error:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#D4AF37] mb-6">Add New Product</h1>
      <form onSubmit={handleSubmit} className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-6 max-w-2xl">
        <div className="mb-4">
          <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Product Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
            placeholder="Enter product name"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all"
            required
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666] resize-none"
            rows="4"
            placeholder="Enter product description"
            required
          />
        </div>

        {/* Image Upload Section */}
        <div className="mb-4">
          <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Product Image</label>
          <ImageUpload
            onImageUpload={handleImageUpload}
            currentImage={formData.image}
          />
          {formData.image && (
            <div className="mt-2 p-2 bg-green-900/30 border border-green-800 rounded-lg">
              <p className="text-green-400 text-sm font-medium">✅ Image uploaded successfully!</p>
              <p className="text-[#888888] text-xs truncate mt-1">{formData.image}</p>
            </div>
          )}
          <input type="hidden" name="image" value={formData.image} />
        </div>

        {/* Has Variants Checkbox */}
        <div className="mb-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={hasVariants}
              onChange={(e) => setHasVariants(e.target.checked)}
              className="w-4 h-4 accent-[#D4AF37]"
            />
            <span className="text-[#C0C0C0] text-sm">This product has multiple sizes (variants)</span>
          </label>
        </div>

        {/* Variants Section */}
        {hasVariants ? (
          <div className="mb-4 p-4 border border-[#333333] rounded-lg bg-[#0A0A0A]">
            <h3 className="font-semibold text-[#D4AF37] mb-3 text-sm">Sizes / Variants</h3>

            <div className="grid grid-cols-3 gap-2 mb-3">
              <input
                type="text"
                placeholder="Size (e.g., 3ml, 6ml)"
                value={currentVariant.size}
                onChange={(e) => setCurrentVariant({ ...currentVariant, size: e.target.value })}
                className="p-2 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666] text-sm"
              />
              <input
                type="number"
                placeholder="Price"
                value={currentVariant.price}
                onChange={(e) => setCurrentVariant({ ...currentVariant, price: e.target.value })}
                className="p-2 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666] text-sm"
              />
              <input
                type="number"
                placeholder="Stock"
                value={currentVariant.stock}
                onChange={(e) => setCurrentVariant({ ...currentVariant, stock: e.target.value })}
                className="p-2 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666] text-sm"
              />
            </div>
            <button
              type="button"
              onClick={addVariant}
              className="bg-[#D4AF37] text-[#0A0A0A] px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-[#F4D03F] transition-all"
            >
              + Add Size
            </button>

            {variants.length > 0 && (
              <div className="mt-3">
                <h4 className="text-sm font-semibold text-[#C0C0C0] mb-2">Added Sizes:</h4>
                {variants.map((v, i) => (
                  <div key={i} className="flex justify-between items-center bg-[#242424] p-2 rounded-lg mb-1">
                    <span className="text-[#C0C0C0] text-sm">
                      {v.size} — ৳{v.price} (Stock: {v.stock})
                    </span>
                    <button
                      type="button"
                      onClick={() => removeVariant(i)}
                      className="text-red-400 text-sm hover:text-red-300 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="mb-4">
              <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Price (৳)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
                placeholder="Enter price"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Stock Quantity</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
                placeholder="Enter stock quantity"
                min="0"
                required
              />
            </div>
          </>
        )}

        {/* Discount Section */}
        <div className="border-t border-[#333333] pt-4 mt-4">
          <h3 className="text-lg font-semibold text-[#D4AF37] mb-3">🏷️ Discount (Optional)</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-3">
              <label className="block text-[#C0C0C0] mb-1 text-sm font-medium">Discount Type</label>
              <select
                name="discountType"
                value={formData.discountType}
                onChange={handleChange}
                className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all"
              >
                <option value="">No Discount</option>
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount (৳)</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="block text-[#C0C0C0] mb-1 text-sm font-medium">Discount Value</label>
              <input
                type="number"
                name="discountValue"
                value={formData.discountValue}
                onChange={handleChange}
                className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
                placeholder={formData.discountType === "percentage" ? "20" : "100"}
                min="0"
              />
            </div>

            <div className="mb-3">
              <label className="block text-[#C0C0C0] mb-1 text-sm font-medium">Start Date</label>
              <input
                type="date"
                name="discountStartDate"
                value={formData.discountStartDate}
                onChange={handleChange}
                className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all"
              />
            </div>

            <div className="mb-3">
              <label className="block text-[#C0C0C0] mb-1 text-sm font-medium">End Date</label>
              <input
                type="date"
                name="discountEndDate"
                value={formData.discountEndDate}
                onChange={handleChange}
                className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#D4AF37] text-[#0A0A0A] font-bold py-3 rounded-lg hover:bg-[#F4D03F] transition-all duration-300 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}