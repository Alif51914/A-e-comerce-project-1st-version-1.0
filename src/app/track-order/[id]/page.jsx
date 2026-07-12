"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { FaTruck, FaBox, FaClipboardCheck, FaCheckCircle, FaTimesCircle, FaArrowLeft } from "react-icons/fa";

const statusSteps = {
  pending: { icon: FaClipboardCheck, label: "অর্ডার প্লেসড", color: "text-yellow-400", bg: "bg-yellow-900 bg-opacity-20" },
  processing: { icon: FaBox, label: "প্রসেসিং", color: "text-blue-400", bg: "bg-blue-900 bg-opacity-20" },
  shipped: { icon: FaTruck, label: "শিপড", color: "text-purple-400", bg: "bg-purple-900 bg-opacity-20" },
  delivered: { icon: FaCheckCircle, label: "ডেলিভার্ড", color: "text-green-400", bg: "bg-green-900 bg-opacity-20" },
  cancelled: { icon: FaTimesCircle, label: "বাতিল", color: "text-red-400", bg: "bg-red-900 bg-opacity-20" },
};

const statusColors = {
  pending: "border-yellow-400 bg-yellow-900 bg-opacity-20",
  processing: "border-blue-400 bg-blue-900 bg-opacity-20",
  shipped: "border-purple-400 bg-purple-900 bg-opacity-20",
  delivered: "border-green-400 bg-green-900 bg-opacity-20",
  cancelled: "border-red-400 bg-red-900 bg-opacity-20",
};

const statusLabels = {
  pending: "পেন্ডিং",
  processing: "প্রসেসিং",
  shipped: "শিপড",
  delivered: "ডেলিভার্ড",
  cancelled: "বাতিল",
};

export default function TrackOrderPage() {
  const params = useParams();
  const orderId = params?.id;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!orderId) return;
    fetchOrder();
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const res = await fetch(`/api/orders/${orderId}`);
      const data = await res.json();
      if (data.success) {
        setOrder(data.data);
      } else {
        setError("অর্ডার খুঁজে পাওয়া যায়নি");
      }
    } catch (error) {
      setError("কিছু একটা ভুল হয়েছে");
    } finally {
      setLoading(false);
    }
  };

  // Format address
  const formatAddress = (address) => {
    if (!address) return "ঠিকানা নেই";
    if (typeof address === 'string') return address;
    if (typeof address === 'object') {
      const parts = [];
      if (address.street) parts.push(address.street);
      if (address.city) parts.push(address.city);
      if (address.state) parts.push(address.state);
      if (address.zipCode) parts.push(address.zipCode);
      if (address.country) parts.push(address.country);
      return parts.length > 0 ? parts.join(", ") : "ঠিকানা নেই";
    }
    return "ঠিকানা নেই";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-10 h-10 xs:w-12 xs:h-12 md:w-14 md:h-14 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-3 xs:mb-4"></div>
          <p className="text-[#C0C0C0] text-sm xs:text-base">অর্ডার লোড হচ্ছে...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-4">
        <div className="bg-[#1A1A1A] border border-[#333333] rounded-2xl p-8 max-w-md w-full text-center">
          <div className="text-5xl mb-4">🔍</div>
          <h2 className="text-xl font-bold text-[#D4AF37] mb-2">অর্ডার পাওয়া যায়নি</h2>
          <p className="text-[#888888] text-sm mb-6">{error || "এই আইডি দিয়ে কোনো অর্ডার নেই"}</p>
          <Link
            href="/shop"
            className="inline-block bg-[#D4AF37] text-[#0A0A0A] px-6 py-3 rounded-xl hover:bg-[#F4D03F] transition-all font-bold"
          >
            শপিং শুরু করুন
          </Link>
        </div>
      </div>
    );
  }

  const currentStatus = order.status || "pending";
  const StatusIcon = statusSteps[currentStatus]?.icon || FaClipboardCheck;
  const statusLabel = statusSteps[currentStatus]?.label || "অর্ডার প্লেসড";
  const statusColor = statusSteps[currentStatus]?.color || "text-yellow-400";

  return (
    <div className="min-h-screen bg-[#0A0A0A] py-8 xs:py-12">
      <div className="container mx-auto px-3 xs:px-4 max-w-3xl">
        {/* Back Button */}
        <Link
          href="/profile"
          className="inline-flex items-center gap-2 text-[#888888] hover:text-[#D4AF37] transition-colors mb-4 xs:mb-6 text-sm"
        >
          <FaArrowLeft size={14} />
          প্রোফাইলে ফিরে যান
        </Link>

        <div className="bg-[#1A1A1A] border border-[#333333] rounded-2xl p-4 xs:p-6 md:p-8">
          {/* Header */}
          <div className="text-center mb-6 xs:mb-8">
            <h1 className="text-xl xs:text-2xl md:text-3xl font-bold text-[#D4AF37] mb-2">
              অর্ডার ট্র্যাক করুন
            </h1>
            <div className="w-16 h-1 bg-[#D4AF37] mx-auto"></div>
          </div>

          {/* Order ID */}
          <div className="bg-[#242424] rounded-xl p-3 xs:p-4 mb-4 xs:mb-6 text-center">
            <p className="text-[#888888] text-[10px] xs:text-xs mb-0.5">অর্ডার আইডি</p>
            <p className="text-[#D4AF37] font-mono font-bold text-sm xs:text-base md:text-lg">
              #{order._id.slice(-8)}
            </p>
            <p className="text-[#888888] text-[10px] xs:text-xs mt-0.5">
              {new Date(order.createdAt).toLocaleDateString("bn-BD", {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </p>
          </div>

          {/* Status */}
          <div className={`border-2 rounded-xl p-4 xs:p-6 mb-6 xs:mb-8 text-center ${statusColors[currentStatus]}`}>
            <StatusIcon className={`text-3xl xs:text-4xl mx-auto mb-2 ${statusColor}`} />
            <h2 className="text-lg xs:text-xl font-bold text-white">{statusLabel}</h2>
            <p className="text-[#888888] text-xs xs:text-sm mt-1">
              বর্তমান স্ট্যাটাস: {statusLabels[currentStatus] || "পেন্ডিং"}
            </p>
          </div>

          {/* Order Summary */}
          <div className="bg-[#242424] rounded-xl p-3 xs:p-4 md:p-6 mb-4 xs:mb-6">
            <h3 className="font-bold text-[#D4AF37] text-sm xs:text-base mb-3">অর্ডার সামারি</h3>

            <div className="space-y-2 mb-3 xs:mb-4">
              {order.items?.map((item, i) => (
                <div key={i} className="flex justify-between text-xs xs:text-sm">
                  <span className="text-[#C0C0C0]">{item.name} × {item.quantity}</span>
                  <span className="text-[#D4AF37]">৳{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-[#333333] pt-2 xs:pt-3 space-y-1">
              <div className="flex justify-between text-xs xs:text-sm">
                <span className="text-[#888888]">সাবটোটাল</span>
                <span className="text-[#C0C0C0]">৳{order.subtotal}</span>
              </div>
              <div className="flex justify-between text-xs xs:text-sm">
                <span className="text-[#888888]">ডেলিভারি চার্জ</span>
                <span className="text-[#C0C0C0]">৳{order.deliveryCharge}</span>
              </div>
              <div className="flex justify-between font-bold text-sm xs:text-base border-t border-[#333333] pt-2">
                <span className="text-[#D4AF37]">মোট</span>
                <span className="text-[#D4AF37]">৳{order.totalAmount}</span>
              </div>
            </div>
          </div>

          {/* Customer Info */}
          <div className="bg-[#242424] rounded-xl p-3 xs:p-4 md:p-6 mb-4 xs:mb-6">
            <h3 className="font-bold text-[#D4AF37] text-sm xs:text-base mb-3">ডেলিভারি তথ্য</h3>
            <div className="space-y-1.5 text-xs xs:text-sm">
              <p><span className="text-[#888888]">নাম:</span> <span className="text-[#C0C0C0]">{order.customerName}</span></p>
              <p><span className="text-[#888888]">ফোন:</span> <span className="text-[#C0C0C0]">{order.phone}</span></p>
              <p><span className="text-[#888888]">ঠিকানা:</span> <span className="text-[#C0C0C0]">{formatAddress(order.address)}</span></p>
              <p><span className="text-[#888888]">পেমেন্ট:</span> <span className="text-[#C0C0C0]">{order.paymentMethod}</span></p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col xs:flex-row gap-3">
            <Link
              href="/profile"
              className="flex-1 bg-[#D4AF37] text-[#0A0A0A] text-center px-4 xs:px-6 py-2.5 xs:py-3 rounded-xl hover:bg-[#F4D03F] transition-all font-bold text-xs xs:text-sm"
            >
              আমার অর্ডার
            </Link>
            <Link
              href="/shop"
              className="flex-1 bg-[#242424] text-[#C0C0C0] text-center px-4 xs:px-6 py-2.5 xs:py-3 rounded-xl hover:bg-[#333333] transition-all font-medium border border-[#333333] text-xs xs:text-sm"
            >
              শপিং চালিয়ে যান
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}