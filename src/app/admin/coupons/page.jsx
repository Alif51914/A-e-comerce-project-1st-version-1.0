"use client";
import { useState, useEffect } from "react";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [loading, setLoading] = useState(false);

  // Form state
  const [form, setForm] = useState({
    code: "",
    discountType: "percentage",
    discountValue: "",
    minOrderAmount: "",
    maxUses: "",
    expiryDate: "",
    applyTo: "all",
    productIds: [],
    categoryIds: [],
  });

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCoupons();
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchCoupons = async () => {
    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch("/api/coupons");
      const data = await res.json();
      setCoupons(data.data || []);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  const fetchProducts = async () => {
    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data.data || []);
    } catch (error) {
      console.error("Fetch products error:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch("/api/categories");
      const data = await res.json();
      setCategories(data.data || []);
    } catch (error) {
      console.error("Fetch categories error:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const url = editingCoupon
        ? `/api/coupons/${editingCoupon._id}`
        : "/api/coupons";
      const method = editingCoupon ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await res.json();

      if (res.ok) {
        alert(editingCoupon ? "কুপন আপডেট হয়েছে!" : "কুপন তৈরি হয়েছে!");
        setShowForm(false);
        setEditingCoupon(null);
        resetForm();
        fetchCoupons();
      } else {
        alert("Error: " + (result.error || "Something went wrong"));
      }
    } catch (error) {
      console.error("Submit error:", error);
      alert("Network error!");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (coupon) => {
    setEditingCoupon(coupon);
    setForm({
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      minOrderAmount: coupon.minOrderAmount,
      maxUses: coupon.maxUses || "",
      expiryDate: new Date(coupon.expiryDate).toISOString().split("T")[0],
      applyTo: coupon.applyTo,
      productIds: coupon.productIds || [],
      categoryIds: coupon.categoryIds || [],
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("আপনি কি নিশ্চিত এই কুপন ডিলিট করতে?")) return;

    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch(`/api/coupons/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        alert("কুপন ডিলিট হয়েছে!");
        fetchCoupons();
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const handleToggleActive = async (id, currentStatus) => {
    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch(`/api/coupons/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ isActive: !currentStatus }),
      });
      if (res.ok) {
        fetchCoupons();
      }
    } catch (error) {
      console.error("Toggle error:", error);
    }
  };

  const resetForm = () => {
    setForm({
      code: "",
      discountType: "percentage",
      discountValue: "",
      minOrderAmount: "",
      maxUses: "",
      expiryDate: "",
      applyTo: "all",
      productIds: [],
      categoryIds: [],
    });
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold text-[#D4AF37]">কুপন ম্যানেজমেন্ট</h1>
        <button
          onClick={() => {
            resetForm();
            setEditingCoupon(null);
            setShowForm(!showForm);
          }}
          className="bg-[#D4AF37] text-[#0A0A0A] px-6 py-2.5 rounded-lg hover:bg-[#F4D03F] transition-all font-bold"
        >
          {showForm ? "বাতিল" : "+ নতুন কুপন"}
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-6 mb-6"
        >
          <h2 className="text-lg font-semibold text-[#D4AF37] mb-4">
            {editingCoupon ? "কুপন এডিট" : "নতুন কুপন তৈরি"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Coupon Code */}
            <div>
              <label className="block text-[#C0C0C0] text-sm font-medium mb-1">
                কুপন কোড <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                required
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                className="w-full bg-[#242424] border border-[#333333] rounded-lg px-3 py-2.5 text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
                placeholder="উ: EID20"
              />
            </div>

            {/* Discount Type */}
            <div>
              <label className="block text-[#C0C0C0] text-sm font-medium mb-1">
                ডিসকাউন্ট টাইপ <span className="text-red-400">*</span>
              </label>
              <select
                value={form.discountType}
                onChange={(e) =>
                  setForm({ ...form, discountType: e.target.value })
                }
                className="w-full bg-[#242424] border border-[#333333] rounded-lg px-3 py-2.5 text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount (টাকা)</option>
              </select>
            </div>

            {/* Discount Value */}
            <div>
              <label className="block text-[#C0C0C0] text-sm font-medium mb-1">
                ডিসকাউন্ট পরিমাণ <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                required
                value={form.discountValue}
                onChange={(e) =>
                  setForm({ ...form, discountValue: e.target.value })
                }
                className="w-full bg-[#242424] border border-[#333333] rounded-lg px-3 py-2.5 text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
                placeholder={form.discountType === "percentage" ? "20" : "100"}
              />
            </div>

            {/* Min Order Amount */}
            <div>
              <label className="block text-[#C0C0C0] text-sm font-medium mb-1">
                ন্যূনতম অর্ডার (টাকা)
              </label>
              <input
                type="number"
                value={form.minOrderAmount}
                onChange={(e) =>
                  setForm({ ...form, minOrderAmount: e.target.value })
                }
                className="w-full bg-[#242424] border border-[#333333] rounded-lg px-3 py-2.5 text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
                placeholder="500"
              />
            </div>

            {/* Max Uses */}
            <div>
              <label className="block text-[#C0C0C0] text-sm font-medium mb-1">
                সর্বোচ্চ ব্যবহার (খালি রাখলে আনলিমিটেড)
              </label>
              <input
                type="number"
                value={form.maxUses}
                onChange={(e) =>
                  setForm({ ...form, maxUses: e.target.value })
                }
                className="w-full bg-[#242424] border border-[#333333] rounded-lg px-3 py-2.5 text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
                placeholder="100"
              />
            </div>

            {/* Expiry Date */}
            <div>
              <label className="block text-[#C0C0C0] text-sm font-medium mb-1">
                মেয়াদ শেষের তারিখ <span className="text-red-400">*</span>
              </label>
              <input
                type="date"
                required
                value={form.expiryDate}
                onChange={(e) =>
                  setForm({ ...form, expiryDate: e.target.value })
                }
                className="w-full bg-[#242424] border border-[#333333] rounded-lg px-3 py-2.5 text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all"
              />
            </div>

            {/* Apply To */}
            <div>
              <label className="block text-[#C0C0C0] text-sm font-medium mb-1">
                প্রযোজ্য হবে
              </label>
              <select
                value={form.applyTo}
                onChange={(e) =>
                  setForm({
                    ...form,
                    applyTo: e.target.value,
                    productIds: [],
                    categoryIds: [],
                  })
                }
                className="w-full bg-[#242424] border border-[#333333] rounded-lg px-3 py-2.5 text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all"
              >
                <option value="all">All Products</option>
                <option value="specific_products">Specific Products</option>
                <option value="specific_categories">Specific Categories</option>
              </select>
            </div>
          </div>

          {/* Product Selection */}
          {form.applyTo === "specific_products" && (
            <div className="mt-4">
              <label className="block text-[#C0C0C0] text-sm font-medium mb-2">
                প্রোডাক্ট সিলেক্ট করুন
              </label>
              <div className="max-h-40 overflow-y-auto bg-[#242424] border border-[#333333] rounded-lg p-2">
                {products.map((product) => (
                  <label
                    key={product._id}
                    className="flex items-center gap-2 py-1.5 text-[#C0C0C0] text-sm hover:text-[#D4AF37] transition-colors cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={form.productIds.includes(product._id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setForm({
                            ...form,
                            productIds: [...form.productIds, product._id],
                          });
                        } else {
                          setForm({
                            ...form,
                            productIds: form.productIds.filter(
                              (id) => id !== product._id
                            ),
                          });
                        }
                      }}
                      className="accent-[#D4AF37]"
                    />
                    {product.name}
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Category Selection */}
          {form.applyTo === "specific_categories" && (
            <div className="mt-4">
              <label className="block text-[#C0C0C0] text-sm font-medium mb-2">
                ক্যাটাগরি সিলেক্ট করুন
              </label>
              <div className="max-h-40 overflow-y-auto bg-[#242424] border border-[#333333] rounded-lg p-2">
                {categories.map((category) => (
                  <label
                    key={category._id}
                    className="flex items-center gap-2 py-1.5 text-[#C0C0C0] text-sm hover:text-[#D4AF37] transition-colors cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={form.categoryIds.includes(category._id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setForm({
                            ...form,
                            categoryIds: [...form.categoryIds, category._id],
                          });
                        } else {
                          setForm({
                            ...form,
                            categoryIds: form.categoryIds.filter(
                              (id) => id !== category._id
                            ),
                          });
                        }
                      }}
                      className="accent-[#D4AF37]"
                    />
                    {category.name}
                  </label>
                ))}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full bg-[#D4AF37] text-[#0A0A0A] font-bold py-3 rounded-lg hover:bg-[#F4D03F] transition-all disabled:opacity-50"
          >
            {loading
              ? "সেভ হচ্ছে..."
              : editingCoupon
              ? "আপডেট কুপন"
              : "কুপন তৈরি"}
          </button>
        </form>
      )}

      {/* Coupons List */}
      <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#242424]">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">কোড</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">ডিসকাউন্ট</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">প্রযোজ্য</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">ব্যবহার</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">মেয়াদ</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">স্ট্যাটাস</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#333333]">
              {coupons.map((coupon) => (
                <tr key={coupon._id} className="hover:bg-[#242424] transition-colors">
                  <td className="px-4 py-3 text-[#D4AF37] font-semibold text-sm">{coupon.code}</td>
                  <td className="px-4 py-3 text-[#C0C0C0] text-sm">
                    {coupon.discountType === "percentage"
                      ? `${coupon.discountValue}%`
                      : `৳${coupon.discountValue}`}
                  </td>
                  <td className="px-4 py-3 text-[#888888] text-sm">
                    {coupon.applyTo === "all"
                      ? "সকল"
                      : coupon.applyTo === "specific_products"
                      ? `${coupon.productIds?.length || 0} প্রোডাক্ট`
                      : `${coupon.categoryIds?.length || 0} ক্যাটাগরি`}
                  </td>
                  <td className="px-4 py-3 text-[#888888] text-sm">
                    {coupon.usedCount}/{coupon.maxUses || "∞"}
                  </td>
                  <td className="px-4 py-3 text-[#888888] text-sm">
                    {new Date(coupon.expiryDate).toLocaleDateString("bn-BD")}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() =>
                        handleToggleActive(coupon._id, coupon.isActive)
                      }
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        coupon.isActive
                          ? "bg-green-900/30 text-green-400 border border-green-900 hover:bg-green-900/50"
                          : "bg-red-900/30 text-red-400 border border-red-900 hover:bg-red-900/50"
                      }`}
                    >
                      {coupon.isActive ? "Active" : "Inactive"}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleEdit(coupon)}
                        className="text-[#D4AF37] hover:text-[#F4D03F] transition-colors text-sm font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(coupon._id)}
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
        {coupons.length === 0 && (
          <p className="text-center py-8 text-[#888888]">কোনো কুপন নেই</p>
        )}
      </div>
    </div>
  );
}