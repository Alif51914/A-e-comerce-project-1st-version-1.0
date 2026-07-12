"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { FaArrowLeft, FaCheck, FaTimes, FaTicketAlt, FaShoppingBag } from "react-icons/fa";

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponData, setCouponData] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    address: "",
    note: "",
    paymentMethod: "Cash on Delivery",
  });

  const deliveryCharge = 60;
  const discountAmount = couponData?.discountAmount || 0;
  const totalAmount = totalPrice + deliveryCharge - discountAmount;

  // ✅ Validation Function
  const validateForm = () => {
    const newErrors = {};

    // 1. নাম চেক
    if (!formData.customerName.trim()) {
      newErrors.customerName = "দয়া করে আপনার নাম লিখুন";
    }

    // 2. ফোন নম্বর চেক (১১ ডিজিট)
    const phoneRegex = /^[0-9]{11}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "দয়া করে ফোন নম্বর দিন";
    } else if (!phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = "ফোন নম্বর ঠিক ১১ ডিজিটের হতে হবে (যেমন: 01712345678)";
    }

    // 3. ঠিকানা চেক
    if (!formData.address.trim()) {
      newErrors.address = "দয়া করে ডেলিভারি ঠিকানা দিন";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // ✅ ফিল্ড এ টাইপ করার সময় error মুছে দিন
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponError("কুপন কোড লিখুন");
      return;
    }

    setCouponLoading(true);
    setCouponError("");

    try {
      const productIds = cartItems.map((item) => item._id || item.id);
      const categoryIds = cartItems.map((item) => item.categoryId || item.category).filter(Boolean);

      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: couponCode,
          cartTotal: totalPrice,
          productIds,
          categoryIds,
        }),
      });

      const data = await res.json();

      if (res.ok && data.valid) {
        setCouponData(data.data);
        setCouponError("");
      } else {
        setCouponData(null);
        setCouponError(data.error || "Invalid কুপন");
      }
    } catch (error) {
      console.error("Coupon error:", error);
      setCouponError("কিছু একটা সমস্যা হয়েছে");
      setCouponData(null);
    } finally {
      setCouponLoading(false);
    }
  };

  const handleRemoveCoupon = () => {
    setCouponCode("");
    setCouponData(null);
    setCouponError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validation Run
    if (!validateForm()) {
      const firstError = Object.keys(errors)[0];
      const element = document.getElementById(firstError);
      if (element) element.focus();
      return;
    }

    if (cartItems.length === 0) {
      alert("আপনার কার্ট খালি!");
      return;
    }

    setLoading(true);

    const orderData = {
      customerName: formData.customerName,
      phone: formData.phone,
      address: formData.address,
      note: formData.note,
      paymentMethod: formData.paymentMethod,
      items: cartItems.map((item) => ({
        productId: item._id || item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      subtotal: totalPrice,
      deliveryCharge: deliveryCharge,
      discountAmount: discountAmount,
      totalAmount: totalAmount,
      ...(couponData && {
        couponCode: couponData.code,
        couponDiscount: couponData.discountAmount,
      }),
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();

      if (res.ok) {
        clearCart();
        router.push(`/checkout/success?orderId=${data.data._id}`);
      } else {
        alert("অর্ডার দিতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
      }
    } catch (error) {
      console.error("Order error:", error);
      alert("কিছু একটা সমস্যা হয়েছে।");
    }

    setLoading(false);
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="container mx-auto px-3 xs:px-4 py-12 xs:py-16 md:py-20 text-center">
          <div className="text-5xl xs:text-6xl md:text-7xl mb-4 xs:mb-6">🛒</div>
          <h1 className="text-xl xs:text-2xl md:text-3xl font-bold text-[#D4AF37] mb-3 xs:mb-4">আপনার কার্ট খালি</h1>
          <p className="text-[#888888] mb-6 xs:mb-8 text-sm xs:text-base md:text-lg">অর্ডার করতে আগে পণ্য যোগ করুন</p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 xs:gap-2 bg-[#D4AF37] text-[#0A0A0A] font-bold px-5 xs:px-8 py-3 xs:py-4 rounded-xl hover:bg-[#F4D03F] transition-all duration-300 shadow-lg shadow-[#D4AF37]/20 text-xs xs:text-sm"
          >
            <FaShoppingBag size={16} />
            শপিং শুরু করুন
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] py-6 xs:py-8 md:py-10">
      <div className="container mx-auto px-3 xs:px-4 max-w-6xl">
        {/* Header */}
        <div className="mb-6 xs:mb-8 md:mb-10">
          <h1 className="text-xl xs:text-2xl md:text-4xl font-bold text-[#D4AF37]">চেকআউট</h1>
          <div className="w-16 xs:w-20 h-1 bg-[#D4AF37] mt-2 xs:mt-3"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 xs:gap-8">
          {/* Delivery Information Form */}
          <div className="bg-[#1A1A1A] border border-[#333333] rounded-2xl p-4 xs:p-6 md:p-8">
            <h2 className="text-lg xs:text-xl font-bold text-[#D4AF37] mb-4 xs:mb-6">ডেলিভারি তথ্য</h2>
            <form onSubmit={handleSubmit} className="space-y-3 xs:space-y-5">
              <div>
                <label className="block text-[#C0C0C0] mb-1.5 xs:mb-2 text-xs xs:text-sm font-medium">
                  পূর্ণ নাম <span className="text-red-400">*</span>
                </label>
                <input
                  id="customerName"
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  placeholder="আপনার পূর্ণ নাম"
                  className={`w-full p-2.5 xs:p-3.5 bg-[#242424] border ${errors.customerName ? 'border-red-500' : 'border-[#333333]'} focus:border-[#D4AF37] rounded-xl text-xs xs:text-sm text-[#C0C0C0] placeholder-[#888888] outline-none transition-all duration-300`}
                />
                {errors.customerName && (
                  <p className="text-red-400 text-xs mt-1">{errors.customerName}</p>
                )}
              </div>

              <div>
                <label className="block text-[#C0C0C0] mb-1.5 xs:mb-2 text-xs xs:text-sm font-medium">
                  ফোন নম্বর <span className="text-red-400">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="01XXXXXXXXX"
                  maxLength={11}
                  className={`w-full p-2.5 xs:p-3.5 bg-[#242424] border ${errors.phone ? 'border-red-500' : 'border-[#333333]'} focus:border-[#D4AF37] rounded-xl text-xs xs:text-sm text-[#C0C0C0] placeholder-[#888888] outline-none transition-all duration-300`}
                />
                {errors.phone && (
                  <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
                )}
                <p className="text-[#666666] text-[10px] mt-1">* ঠিক ১১ ডিজিটের নম্বর দিন</p>
              </div>

              <div>
                <label className="block text-[#C0C0C0] mb-1.5 xs:mb-2 text-xs xs:text-sm font-medium">
                  ডেলিভারি ঠিকানা <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="বাড়ি নম্বর, রাস্তা, এলাকা, জেলা"
                  rows="3"
                  className={`w-full p-2.5 xs:p-3.5 bg-[#242424] border ${errors.address ? 'border-red-500' : 'border-[#333333]'} focus:border-[#D4AF37] rounded-xl text-xs xs:text-sm text-[#C0C0C0] placeholder-[#888888] outline-none transition-all duration-300 resize-none`}
                />
                {errors.address && (
                  <p className="text-red-400 text-xs mt-1">{errors.address}</p>
                )}
              </div>

              {/* ✅ Payment Method - শুধু Cash on delivery */}
              <div>
                <label className="block text-[#C0C0C0] mb-1.5 xs:mb-2 text-xs xs:text-sm font-medium">
                  পেমেন্ট পদ্ধতি <span className="text-red-400">*</span>
                </label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  className="w-full p-2.5 xs:p-3.5 bg-[#242424] border border-[#333333] focus:border-[#D4AF37] rounded-xl text-xs xs:text-sm text-[#C0C0C0] outline-none transition-all duration-300 appearance-none cursor-pointer"
                >
                  <option value="Cash on Delivery">ক্যাশ অন ডেলিভারি</option>
                  {/* ✅ bKash, Nagad কমেন্ট করে রাখা হলো */}
                  {/* <option value="bKash">bKash</option> */}
                  {/* <option value="Nagad">Nagad</option> */}
                </select>
                <p className="text-[#666666] text-[10px] mt-1">* শুধুমাত্র ক্যাশ অন ডেলিভারি উপলব্ধ</p>
              </div>

              <div>
                <label className="block text-[#C0C0C0] mb-1.5 xs:mb-2 text-xs xs:text-sm font-medium">বিশেষ নির্দেশনা (ঐচ্ছিক)</label>
                <textarea
                  name="note"
                  value={formData.note}
                  onChange={handleChange}
                  placeholder="কোনো বিশেষ নির্দেশনা থাকলে লিখুন"
                  className="w-full p-2.5 xs:p-3.5 bg-[#242424] border border-[#333333] focus:border-[#D4AF37] rounded-xl text-xs xs:text-sm text-[#C0C0C0] placeholder-[#888888] outline-none transition-all duration-300"
                  rows="2"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#D4AF37] text-[#0A0A0A] py-3 xs:py-4 rounded-xl hover:bg-[#F4D03F] transition-all duration-300 font-bold text-sm xs:text-base md:text-lg disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#D4AF37]/20 flex items-center justify-center gap-1.5 xs:gap-2"
              >
                <FaCheck size={16} />
                {loading ? "অর্ডার দেওয়া হচ্ছে..." : "অর্ডার কনফার্ম করুন"}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-[#1A1A1A] border border-[#333333] rounded-2xl p-4 xs:p-6 md:p-8 lg:sticky lg:top-24">
              <h2 className="text-lg xs:text-xl font-bold text-[#D4AF37] mb-4 xs:mb-6">অর্ডার সামারি</h2>

              {/* Cart Items */}
              <div className="space-y-3 xs:space-y-4 mb-4 xs:mb-6">
                {cartItems.map((item) => (
                  <div
                    key={item._id || item.id}
                    className="flex justify-between items-center pb-2.5 xs:pb-3 border-b border-[#2A2A2A]"
                  >
                    <div>
                      <p className="font-medium text-[#C0C0C0] text-xs xs:text-sm">{item.name}</p>
                      <p className="text-[10px] xs:text-xs text-[#888888] mt-0.5 xs:mt-1">
                        ৳{item.price} × {item.quantity}
                      </p>
                    </div>
                    <p className="font-semibold text-[#D4AF37] text-xs xs:text-sm">
                      ৳{item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 xs:space-y-3 pb-3 xs:pb-4 border-b border-[#333333]">
                <div className="flex justify-between text-[#888888] text-xs xs:text-sm">
                  <span>সাবটোটাল:</span>
                  <span>৳ {totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#888888] text-xs xs:text-sm">
                  <span>ডেলিভারি চার্জ:</span>
                  <span>৳ {deliveryCharge}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-400 text-xs xs:text-sm">
                    <span>ডিসকাউন্ট ({couponData.code}):</span>
                    <span>-৳ {discountAmount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              {/* Total */}
              <div className="flex justify-between font-bold mt-3 xs:mt-4 pb-3 xs:pb-4 border-b border-[#333333]">
                <span className="text-[#C0C0C0] text-sm xs:text-base">মোট পরিশোধ:</span>
                <span className="text-[#D4AF37] text-base xs:text-lg md:text-xl">৳ {totalAmount.toLocaleString()}</span>
              </div>

              {/* Coupon Section */}
              <div className="mt-4 xs:mt-5">
                <label className="flex items-center gap-1.5 xs:gap-2 text-[#C0C0C0] text-xs xs:text-sm font-medium mb-2 xs:mb-3">
                  <FaTicketAlt className="text-[#D4AF37]" size={12} />
                  কুপন কোড
                </label>

                {couponData ? (
                  <div className="flex items-center justify-between bg-[#0A0A0A] border border-green-900 rounded-xl px-3 xs:px-4 py-2.5 xs:py-3">
                    <div>
                      <p className="text-green-400 font-semibold text-xs xs:text-sm">
                        🎫 {couponData.code}
                      </p>
                      <p className="text-green-500 text-[10px] xs:text-xs mt-0.5">
                        -৳ {couponData.discountAmount.toLocaleString()} ছাড়
                      </p>
                    </div>
                    <button
                      onClick={handleRemoveCoupon}
                      className="text-red-400 hover:text-red-300 transition-colors"
                    >
                      <FaTimes size={14} />
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-1.5 xs:gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => {
                        setCouponCode(e.target.value.toUpperCase());
                        setCouponError("");
                      }}
                      placeholder="কুপন কোড লিখুন"
                      className="flex-1 bg-[#242424] border border-[#333333] focus:border-[#D4AF37] rounded-xl px-3 xs:px-4 py-2.5 xs:py-3 text-xs xs:text-sm text-[#C0C0C0] placeholder-[#888888] outline-none transition-all duration-300"
                    />
                    <button
                      onClick={handleApplyCoupon}
                      disabled={couponLoading}
                      className="bg-[#D4AF37] text-[#0A0A0A] px-3 xs:px-5 py-2.5 xs:py-3 rounded-xl hover:bg-[#F4D03F] transition-all duration-300 disabled:opacity-50 whitespace-nowrap font-semibold text-xs xs:text-sm"
                    >
                      {couponLoading ? "চেকিং..." : "Apply"}
                    </button>
                  </div>
                )}

                {couponError && (
                  <p className="text-red-400 text-[10px] xs:text-xs mt-1.5 xs:mt-2 flex items-center gap-1">
                    <FaTimes size={8} />
                    {couponError}
                  </p>
                )}
              </div>
            </div>

            <Link
              href="/cart"
              className="flex items-center justify-center gap-1.5 xs:gap-2 text-[#888888] hover:text-[#D4AF37] mt-4 xs:mt-5 transition-colors text-xs xs:text-sm"
            >
              <FaArrowLeft size={12} />
              কার্টে ফিরে যান
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}