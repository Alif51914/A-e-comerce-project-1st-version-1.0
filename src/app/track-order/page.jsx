"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaTruck, FaSearch } from "react-icons/fa";

export default function TrackOrderPage() {
  const router = useRouter();
  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async (e) => {
    e.preventDefault();

    const trimmedId = orderId.trim();
    if (!trimmedId) {
      setError("অর্ডার আইডি দিন");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`/api/orders/${trimmedId}`);
      const data = await res.json();

      if (data.success) {
        router.push(`/track-order/${trimmedId}`);
      } else {
        setError("অর্ডার খুঁজে পাওয়া যায়নি। সঠিক অর্ডার আইডি দিন।");
      }
    } catch (error) {
      setError("কিছু একটা ভুল হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] py-12 xs:py-16 md:py-20">
      <div className="container mx-auto px-3 xs:px-4 max-w-2xl">
        <div className="bg-[#1A1A1A] border border-[#333333] rounded-2xl p-6 xs:p-8 md:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#D4AF37] bg-opacity-10 border-2 border-[#D4AF37] rounded-full mb-4">
              <FaTruck className="text-[#D4AF37] text-3xl" />
            </div>
            <h1
              className="text-2xl xs:text-3xl md:text-4xl font-bold mb-2"
              style={{
                color: '#F5F5F5',
                borderBottom: '3px solid #D4AF37',
                display: 'inline-block',
                paddingBottom: '4px'
              }}
            >
              অর্ডার ট্র্যাক করুন
            </h1>
            <div className="w-16 h-1 bg-[#D4AF37] mx-auto"></div>
            <p className="text-[#888888] text-sm xs:text-base mt-3">
              আপনার অর্ডার আইডি দিয়ে অর্ডার ট্র্যাক করুন
            </p>
          </div>

          {/* Search Form */}
          <form onSubmit={handleTrack} className="space-y-4">
            <div>
              <label className="block text-[#C0C0C0] text-sm font-medium mb-2">
                অর্ডার আইডি
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="যেমন: 6a456a02892b4b6bc5cee865"
                  className="w-full bg-[#242424] border border-[#333333] focus:border-[#D4AF37] rounded-xl px-4 py-3.5 text-sm text-[#C0C0C0] placeholder-[#888888] outline-none transition-all duration-300"
                />
                <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-[#888888]" />
              </div>
              {error && (
                <p className="text-red-400 text-sm mt-2">{error}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#D4AF37] text-black font-bold py-3.5 rounded-xl hover:bg-[#F4D03F] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/20 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-[#0A0A0A] border-t-transparent rounded-full animate-spin"></div>
                  লোড হচ্ছে...
                </>
              ) : (
                <>
                  <FaSearch size={16} />
                  অর্ডার ট্র্যাক করুন
                </>
              )}
            </button>
          </form>

          {/* Help Text */}
          <div className="mt-6 text-center">
            <p className="text-[#666666] text-xs">
              আপনার অর্ডার আইডি অর্ডার কনফার্মেশন পেজে পাবেন
            </p>
            <div className="flex flex-col xs:flex-row gap-3 justify-center mt-4">
             <Link
              href="/profile"
              className="text-[#D4AF37] text-sm hover:underline transition-all"
            >
              আমার অর্ডার দেখুন →
            </Link>
              <Link
                href="/shop"
                className="text-[#888888] text-sm hover:text-[#D4AF37] transition-all"
              >
                শপিং শুরু করুন →
              </Link>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-6 bg-[#1A1A1A] border border-[#333333] rounded-2xl p-4 xs:p-6">
          <h3 className="text-[#C0C0C0] text-sm font-medium mb-3">
            💡 টিপ: আপনার অর্ডার আইডি কোথায় পাবেন?
          </h3>
          <ul className="text-[#888888] text-xs space-y-2">
            <li>• অর্ডার সফল পেজে দেখুন</li>
            <li>• প্রোফাইল → আমার অর্ডার এ গিয়ে দেখুন</li>
            <li>• কনফার্মেশন ইমেইলে দেখুন</li>
          </ul>
        </div>
      </div>
    </div>
  );
}