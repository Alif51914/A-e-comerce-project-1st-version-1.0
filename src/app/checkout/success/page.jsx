"use client";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { FaCheckCircle, FaHome, FaShoppingBag, FaTruck } from "react-icons/fa";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
      <div className="container mx-auto px-3 xs:px-4 py-12 xs:py-16 md:py-20 text-center">
        {/* Success Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 xs:w-20 xs:h-20 md:w-24 md:h-24 bg-[#D4AF37]/10 border-2 border-[#D4AF37] rounded-full mb-5 xs:mb-6 md:mb-8">
          <FaCheckCircle className="text-[#D4AF37] text-3xl xs:text-4xl md:text-5xl" />
        </div>

        <h1 className="text-xl xs:text-2xl md:text-4xl font-bold text-[#D4AF37] mb-3 xs:mb-4">
          অর্ডার সফল হয়েছে! 🎉
        </h1>
        <div className="w-16 xs:w-20 h-1 bg-[#D4AF37] mx-auto mb-4 xs:mb-6"></div>

        <p className="text-[#C0C0C0] text-sm xs:text-base md:text-lg mb-2 xs:mb-3">
          আপনার অর্ডার সফলভাবে দেওয়া হয়েছে।
        </p>

        {orderId && (
          <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl inline-block px-4 xs:px-6 py-2.5 xs:py-3 mb-4 xs:mb-6">
            <p className="text-[#888888] text-xs xs:text-sm mb-0.5 xs:mb-1">অর্ডার আইডি</p>
            <p className="text-[#D4AF37] font-mono font-bold text-sm xs:text-base md:text-lg">{orderId}</p>
          </div>
        )}

        <p className="text-[#888888] mb-6 xs:mb-8 md:mb-10 text-sm xs:text-base md:text-lg">
          আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।
        </p>

        {/* ✅ NEW: Track Order Button */}
        {orderId && (
          <Link
            href={`/track-order/${orderId}`}
            style={{ color: '#000000' }}
            className="inline-flex items-center justify-center gap-2 bg-[#D4AF37] font-bold px-6 xs:px-10 py-3 xs:py-4 rounded-xl hover:bg-[#F4D03F] transition-all duration-300 shadow-lg shadow-[#D4AF37]/20 text-sm xs:text-base mb-4 w-full sm:w-auto"
          >
            <FaTruck size={18} />
            অর্ডার ট্র্যাক করুন
          </Link>
        )}

        <div className="flex flex-col sm:flex-row gap-3 xs:gap-4 justify-center">
          <Link
            href="/shop"
            style={{ color: '#000000' }}
            className="inline-flex items-center justify-center gap-1.5 xs:gap-2 bg-[#D4AF37] font-bold px-5 xs:px-8 py-3 xs:py-4 rounded-xl hover:bg-[#F4D03F] transition-all duration-300 shadow-lg shadow-[#D4AF37]/20 text-xs xs:text-sm flex-1"
          >
            <FaShoppingBag size={14} />
            শপিং চালিয়ে যান
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-1.5 xs:gap-2 bg-[#1A1A1A] text-[#C0C0C0] border border-[#333333] hover:border-[#D4AF37] hover:text-[#D4AF37] font-bold px-5 xs:px-8 py-3 xs:py-4 rounded-xl transition-all duration-300 text-xs xs:text-sm flex-1"
          >
            <FaHome size={14} />
            হোমে যান
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-10 h-10 xs:w-12 xs:h-12 md:w-14 md:h-14 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-3 xs:mb-4"></div>
          <p className="text-[#C0C0C0] text-xs xs:text-sm">Loading...</p>
        </div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}