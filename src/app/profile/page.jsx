"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaUser, FaEdit, FaSignOutAlt, FaShoppingBag, FaPhone, FaMapMarkerAlt, FaEnvelope, FaStar, FaGem } from "react-icons/fa";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", address: "" });
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  const statusColors = {
    pending: "bg-yellow-900/20 text-yellow-400 border border-yellow-900/50",
    processing: "bg-blue-900/20 text-blue-400 border border-blue-900/50",
    shipped: "bg-purple-900/20 text-purple-400 border border-purple-900/50",
    delivered: "bg-green-900/20 text-green-400 border border-green-900/50",
    cancelled: "bg-red-900/20 text-red-400 border border-red-900/50",
  };

  const statusLabels = {
    pending: "পেন্ডিং",
    processing: "প্রসেসিং",
    shipped: "শিপড",
    delivered: "ডেলিভার্ড",
    cancelled: "বাতিল",
  };

  const formatAddress = (address) => {
    if (!address) return "যোগ করুন";
    if (typeof address === "string") return address;
    if (typeof address === "object") {
      const parts = [];
      if (address.street) parts.push(address.street);
      if (address.city) parts.push(address.city);
      if (address.state) parts.push(address.state);
      if (address.zipCode) parts.push(address.zipCode);
      if (address.country) parts.push(address.country);
      return parts.length > 0 ? parts.join(", ") : "যোগ করুন";
    }
    return "যোগ করুন";
  };

  const addressToString = (address) => {
    if (!address) return "";
    if (typeof address === "string") return address;
    if (typeof address === "object") return formatAddress(address);
    return "";
  };

  // ✅ Cookie থেকে User Data Fetch করুন
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // User fetch (Cookie auto send)
        const userRes = await fetch("/api/auth/user");
        const userData = await userRes.json();
        if (userData.success) {
          setUser(userData.data);
          setFormData({
            name: userData.data.name || "",
            email: userData.data.email || "",
            phone: userData.data.phone || "",
            address: addressToString(userData.data.address),
          });
        } else {
          router.push("/");
        }

        // Orders fetch (Cookie auto send)
        const ordersRes = await fetch("/api/orders/myorders");
        const ordersData = await ordersRes.json();
        if (ordersData.success) {
          setOrders(ordersData.data || []);
        }
      } catch (error) {
        console.error(error);
        router.push("/");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [router]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch("/api/auth/user", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.data);
        setEditing(false);
      } else {
        alert("Failed to update profile");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  };

  // Decorative ornamental divider
  const Ornament = () => (
    <div className="flex items-center justify-center gap-2 xs:gap-3 my-1">
      <span className="h-px w-8 xs:w-12 bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
      <FaGem className="text-[#D4AF37]" size={9} />
      <span className="h-px w-8 xs:w-12 bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-[#070605] flex items-center justify-center">
        <div className="text-center">
          <div className="relative inline-block w-12 h-12 xs:w-14 xs:h-14 md:w-16 md:h-16 mb-3 xs:mb-4">
            <div className="absolute inset-0 rounded-full border-2 border-[#2A2418]" />
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#D4AF37] border-r-[#F4D03F] animate-spin" />
          </div>
          <p className="text-[#C0A968] text-sm xs:text-base md:text-lg tracking-wide" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            আপনার প্রোফাইল প্রস্তুত হচ্ছে...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen py-8 xs:py-10 md:py-14 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 900px 500px at 50% -10%, rgba(212,175,55,0.10), transparent 60%), #070605",
      }}
    >
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Marcellus&display=swap');
        .font-display { font-family: 'Marcellus', serif; }
        .font-elegant { font-family: 'Cormorant Garamond', serif; }
        @keyframes shimmerMove {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .gold-shimmer-border {
          position: relative;
        }
        .gold-shimmer-border::before {
          content: "";
          position: absolute;
          inset: 0;
          padding: 1px;
          border-radius: inherit;
          background: linear-gradient(115deg, #6b5518 0%, #D4AF37 25%, #F9E6A8 50%, #D4AF37 75%, #6b5518 100%);
          background-size: 200% 100%;
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          animation: shimmerMove 6s linear infinite;
          pointer-events: none;
        }
      `}</style>

      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] opacity-[0.05]"
        style={{
          background: "radial-gradient(circle, #D4AF37 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-3 xs:px-4 max-w-4xl relative">
        {/* Header */}
        <div className="text-center mb-8 xs:mb-10 md:mb-12">
          <p className="uppercase tracking-[0.3em] text-[#8a7530] text-[10px] xs:text-xs mb-2 xs:mb-3">
            My Account
          </p>
          <h1
            className="font-display text-2xl xs:text-3xl md:text-5xl bg-gradient-to-b from-[#F4D03F] via-[#D4AF37] to-[#9c7a1f] bg-clip-text text-transparent mb-3 xs:mb-4"
          >
            আমার প্রোফাইল
          </h1>
          <Ornament />
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-1 mb-8 xs:mb-10">
          <div className="inline-flex bg-[#141210] border border-[#2A2418] rounded-full p-1 xs:p-1.5">
            <button
              onClick={() => setActiveTab("profile")}
              className={`px-4 xs:px-7 py-2 xs:py-2.5 rounded-full font-medium transition-all duration-300 text-xs xs:text-sm flex items-center gap-1.5 xs:gap-2 ${
                activeTab === "profile"
                  ? "bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#B8860B] text-[#0A0A0A] shadow-lg shadow-[#D4AF37]/20"
                  : "text-[#8a8a8a] hover:text-[#C0C0C0]"
              }`}
            >
              <FaUser size={11} />
              প্রোফাইল
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`px-4 xs:px-7 py-2 xs:py-2.5 rounded-full font-medium transition-all duration-300 text-xs xs:text-sm flex items-center gap-1.5 xs:gap-2 ${
                activeTab === "orders"
                  ? "bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#B8860B] text-[#0A0A0A] shadow-lg shadow-[#D4AF37]/20"
                  : "text-[#8a8a8a] hover:text-[#C0C0C0]"
              }`}
            >
              <FaShoppingBag size={11} />
              আমার অর্ডার ({orders.length})
            </button>
          </div>
        </div>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="max-w-lg mx-auto">
            <div className="gold-shimmer-border rounded-3xl">
              <div className="bg-gradient-to-b from-[#151310] to-[#0d0c0a] rounded-3xl p-5 xs:p-7 md:p-9">
                {/* Avatar & Info */}
                <div className="flex flex-col items-center text-center mb-7 xs:mb-9 pb-6 xs:pb-7 border-b border-[#D4AF37]/15">
                  <div className="relative w-20 h-20 xs:w-24 xs:h-24 mb-4">
                    <div
                      className="absolute -inset-1.5 rounded-full opacity-70 blur-md"
                      style={{ background: "conic-gradient(from 0deg, #D4AF37, #F4D03F, #7a5f14, #D4AF37)" }}
                    />
                    <div className="relative w-full h-full rounded-full bg-gradient-to-br from-[#F4D03F] via-[#D4AF37] to-[#8a6d1a] flex items-center justify-center text-[#0A0A0A] text-2xl xs:text-3xl font-display border-2 border-[#0d0c0a]">
                      {user?.name?.charAt(0).toUpperCase() || <FaUser size={22} />}
                    </div>
                  </div>
                  <h2 className="font-display text-xl xs:text-2xl text-[#EFD48A] tracking-wide">{user?.name || "User"}</h2>
                  <p className="text-[#8a8a8a] text-xs xs:text-sm mt-1">{user?.email}</p>
                  {user?.role === "admin" && (
                    <span className="inline-flex items-center gap-1 mt-2.5 xs:mt-3 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30 px-2.5 xs:px-3 py-1 rounded-full text-[10px] xs:text-xs font-medium">
                      <FaStar size={8} />
                      Admin
                    </span>
                  )}
                </div>

                {editing ? (
                  <form onSubmit={handleUpdate} className="space-y-3 xs:space-y-5">
                    <div>
                      <label className="block text-[#C0A968] mb-1.5 xs:mb-2 text-xs xs:text-sm font-medium font-elegant tracking-wide">নাম</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-2.5 xs:p-3.5 bg-[#1a1712] border border-[#332b18] focus:border-[#D4AF37] rounded-xl text-xs xs:text-sm text-[#E5D5A8] placeholder-[#6b6b6b] outline-none transition-all duration-300"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[#C0A968] mb-1.5 xs:mb-2 text-xs xs:text-sm font-medium font-elegant tracking-wide">ইমেইল</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-2.5 xs:p-3.5 bg-[#1a1712] border border-[#332b18] focus:border-[#D4AF37] rounded-xl text-xs xs:text-sm text-[#E5D5A8] placeholder-[#6b6b6b] outline-none transition-all duration-300"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[#C0A968] mb-1.5 xs:mb-2 text-xs xs:text-sm font-medium font-elegant tracking-wide">
                        <FaPhone className="inline mr-1 xs:mr-2 text-[#D4AF37]" size={10} />
                        ফোন নম্বর
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="01XXXXXXXXX"
                        className="w-full p-2.5 xs:p-3.5 bg-[#1a1712] border border-[#332b18] focus:border-[#D4AF37] rounded-xl text-xs xs:text-sm text-[#E5D5A8] placeholder-[#6b6b6b] outline-none transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-[#C0A968] mb-1.5 xs:mb-2 text-xs xs:text-sm font-medium font-elegant tracking-wide">
                        <FaMapMarkerAlt className="inline mr-1 xs:mr-2 text-[#D4AF37]" size={10} />
                        ঠিকানা
                      </label>
                      <textarea
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        placeholder="আপনার সম্পূর্ণ ঠিকানা লিখুন"
                        rows={3}
                        className="w-full p-2.5 xs:p-3.5 bg-[#1a1712] border border-[#332b18] focus:border-[#D4AF37] rounded-xl text-xs xs:text-sm text-[#E5D5A8] placeholder-[#6b6b6b] outline-none transition-all duration-300 resize-none"
                      />
                    </div>
                    <div className="flex gap-2 xs:gap-3 pt-1 xs:pt-2">
                      <button
                        type="submit"
                        disabled={saving}
                        className="flex-1 bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#B8860B] text-[#0A0A0A] py-2.5 xs:py-3 rounded-xl hover:brightness-110 transition-all duration-300 font-bold text-xs xs:text-sm disabled:opacity-50 shadow-lg shadow-[#D4AF37]/20"
                      >
                        {saving ? "সেভ হচ্ছে..." : "সেভ করুন"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditing(false)}
                        className="flex-1 bg-[#1a1712] text-[#C0C0C0] py-2.5 xs:py-3 rounded-xl hover:bg-[#242018] transition-all duration-300 font-medium text-xs xs:text-sm border border-[#332b18]"
                      >
                        বাতিল
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-2.5 xs:space-y-3">
                    <div className="flex items-center justify-between py-3 xs:py-3.5 px-3 xs:px-4 rounded-xl bg-[#141210]/70 border border-[#2A2418]">
                      <span className="text-[#8a8a8a] flex items-center gap-2 xs:gap-2.5 text-xs xs:text-sm">
                        <span className="w-6 h-6 xs:w-7 xs:h-7 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                          <FaUser className="text-[#D4AF37]" size={10} />
                        </span>
                        নাম
                      </span>
                      <span className="font-medium text-[#E5D5A8] text-xs xs:text-sm">{user?.name}</span>
                    </div>
                    <div className="flex items-center justify-between py-3 xs:py-3.5 px-3 xs:px-4 rounded-xl bg-[#141210]/70 border border-[#2A2418]">
                      <span className="text-[#8a8a8a] flex items-center gap-2 xs:gap-2.5 text-xs xs:text-sm">
                        <span className="w-6 h-6 xs:w-7 xs:h-7 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                          <FaEnvelope className="text-[#D4AF37]" size={10} />
                        </span>
                        ইমেইল
                      </span>
                      <span className="font-medium text-[#E5D5A8] text-xs xs:text-sm">{user?.email}</span>
                    </div>
                    <div className="flex items-center justify-between py-3 xs:py-3.5 px-3 xs:px-4 rounded-xl bg-[#141210]/70 border border-[#2A2418]">
                      <span className="text-[#8a8a8a] flex items-center gap-2 xs:gap-2.5 text-xs xs:text-sm">
                        <span className="w-6 h-6 xs:w-7 xs:h-7 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                          <FaPhone className="text-[#D4AF37]" size={10} />
                        </span>
                        ফোন নম্বর
                      </span>
                      <span className="font-medium text-[#E5D5A8] text-xs xs:text-sm">{user?.phone || "যোগ করুন"}</span>
                    </div>
                    <div className="flex items-center justify-between py-3 xs:py-3.5 px-3 xs:px-4 rounded-xl bg-[#141210]/70 border border-[#2A2418]">
                      <span className="text-[#8a8a8a] flex items-center gap-2 xs:gap-2.5 text-xs xs:text-sm">
                        <span className="w-6 h-6 xs:w-7 xs:h-7 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                          <FaMapMarkerAlt className="text-[#D4AF37]" size={10} />
                        </span>
                        ঠিকানা
                      </span>
                      <span className="font-medium text-[#E5D5A8] text-right max-w-[150px] xs:max-w-[200px] text-xs xs:text-sm">
                        {formatAddress(user?.address)}
                      </span>
                    </div>

                    <div className="pt-2 xs:pt-3 space-y-2.5 xs:space-y-3">
                      <button
                        onClick={() => setEditing(true)}
                        className="w-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#B8860B] text-[#0A0A0A] py-2.5 xs:py-3 rounded-xl hover:brightness-110 transition-all duration-300 font-bold flex items-center justify-center gap-1.5 xs:gap-2 shadow-lg shadow-[#D4AF37]/20 text-xs xs:text-sm"
                      >
                        <FaEdit size={13} />
                        প্রোফাইল এডিট করুন
                      </button>

                      <button
                        onClick={handleLogout}
                        className="w-full bg-transparent border border-red-900/60 text-red-400 py-2.5 xs:py-3 rounded-xl hover:bg-red-900/20 transition-all duration-300 font-medium flex items-center justify-center gap-1.5 xs:gap-2 text-xs xs:text-sm"
                      >
                        <FaSignOutAlt size={13} />
                        লগআউট
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div>
            {orders.length === 0 ? (
              <div className="text-center py-12 xs:py-14 md:py-20">
                <div className="w-16 h-16 xs:w-20 xs:h-20 mx-auto mb-4 xs:mb-5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/25 flex items-center justify-center">
                  <FaShoppingBag className="text-[#D4AF37]" size={24} />
                </div>
                <p className="font-elegant text-[#C0A968] text-lg xs:text-xl md:text-2xl mb-1.5 xs:mb-2">এখনো কোনো অর্ডার নেই</p>
                <p className="text-[#6b6b6b] text-xs xs:text-sm mb-5 xs:mb-7">আপনার প্রথম সুগন্ধি সংগ্রহ শুরু করুন</p>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 xs:gap-2 bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#B8860B] text-[#0A0A0A] font-bold px-6 xs:px-8 py-3 xs:py-4 rounded-xl hover:brightness-110 transition-all duration-300 shadow-lg shadow-[#D4AF37]/20 text-xs xs:text-sm"
                >
                  <FaShoppingBag size={14} />
                  শপিং শুরু করুন
                </Link>
              </div>
            ) : (
              <div className="space-y-3 xs:space-y-4 max-w-2xl mx-auto">
                {orders.map((order) => (
                  <div
                    key={order._id}
                    className="relative bg-gradient-to-b from-[#151310] to-[#0d0c0a] border border-[#2A2418] hover:border-[#D4AF37]/40 rounded-2xl p-4 xs:p-5 transition-all duration-300 overflow-hidden"
                  >
                    <span className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#F4D03F] via-[#D4AF37] to-[#8a6d1a]" />
                    <div className="flex justify-between items-start mb-3 xs:mb-4 pl-2">
                      <div>
                        <p className="font-mono text-xs xs:text-sm text-[#D4AF37]">#{order._id.slice(-8)}</p>
                        <p className="text-[10px] xs:text-xs text-[#6b6b6b] mt-0.5 xs:mt-1">
                          {new Date(order.createdAt).toLocaleDateString("bn-BD")}
                        </p>
                      </div>
                      <span className={`px-2 xs:px-3 py-0.5 xs:py-1 rounded-full text-[10px] xs:text-xs font-medium ${statusColors[order.status] || statusColors.pending}`}>
                        {statusLabels[order.status] || "পেন্ডিং"}
                      </span>
                    </div>
                    <div className="space-y-1.5 xs:space-y-2 mb-3 xs:mb-4 pl-2">
                      {order.items?.map((item, i) => (
                        <div key={i} className="flex justify-between text-xs xs:text-sm">
                          <span className="text-[#C0C0C0]">{item.name} × {item.quantity}</span>
                          <span className="text-[#D4AF37]">৳{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between font-bold border-t border-[#2A2418] pt-3 xs:pt-4 pl-2">
                      <span className="text-[#C0C0C0] text-xs xs:text-sm">মোট:</span>
                      <span className="text-[#D4AF37] text-base xs:text-lg font-display">৳{order.totalAmount}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}