"use client";
import { useState, useEffect, useCallback } from "react";

const statusColors = {
  pending: "bg-yellow-900/30 text-yellow-400 border border-yellow-900",
  processing: "bg-blue-900/30 text-blue-400 border border-blue-900",
  shipped: "bg-purple-900/30 text-purple-400 border border-purple-900",
  delivered: "bg-green-900/30 text-green-400 border border-green-900",
  cancelled: "bg-red-900/30 text-red-400 border border-red-900",
};

const statusLabels = {
  pending: "পেন্ডিং",
  processing: "প্রসেসিং",
  shipped: "শিপড",
  delivered: "ডেলিভার্ড",
  cancelled: "বাতিল",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");

  const fetchOrders = useCallback(async () => {
    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch("/api/orders");
      const data = await res.json();
      setOrders(data.data || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const updateStatus = async (orderId, newStatus) => {
    // ✅ Cookie auto send হবে, Token দরকার নেই
    const res = await fetch(`/api/orders/${orderId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) {
      fetchOrders();
      if (selectedOrder?._id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    }
  };

  const deleteOrder = async (orderId) => {
    if (!confirm("এই অর্ডারটি ডিলিট করবেন?")) return;
    // ✅ Cookie auto send হবে, Token দরকার নেই
    await fetch(`/api/orders/${orderId}`, {
      method: "DELETE",
    });
    setSelectedOrder(null);
    fetchOrders();
  };

  const filteredOrders = filterStatus === "all"
    ? orders
    : orders.filter(o => o.status === filterStatus);

  if (loading) return (
    <div className="flex justify-center items-center min-h-[400px]">
      <div className="text-center">
        <div className="inline-block w-10 h-10 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-3"></div>
        <p className="text-[#888888]">Loading orders...</p>
      </div>
    </div>
  );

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

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#D4AF37] mb-6">Orders ({orders.length})</h1>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {["all", "pending", "processing", "shipped", "delivered", "cancelled"].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filterStatus === status
                ? "bg-[#D4AF37] text-[#0A0A0A] shadow-lg shadow-[#D4AF37]/20"
                : "bg-[#242424] text-[#888888] border border-[#333333] hover:border-[#D4AF37] hover:text-[#D4AF37]"
            }`}
          >
            {status === "all" ? "সব" : statusLabels[status]}
            {status === "all"
              ? ` (${orders.length})`
              : ` (${orders.filter(o => o.status === status).length})`}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        {/* Orders Table */}
        <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-[#242424]">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Order ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Customer</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Total</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#333333]">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-10 text-[#888888]">
                      কোনো অর্ডার নেই
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr
                      key={order._id}
                      className={`cursor-pointer hover:bg-[#242424] transition-colors ${
                        selectedOrder?._id === order._id ? "bg-[#242424] border-l-2 border-[#D4AF37]" : ""
                      }`}
                      onClick={() => setSelectedOrder(order)}
                    >
                      <td className="px-4 py-3 text-sm font-mono text-[#D4AF37]">#{order._id.slice(-6)}</td>
                      <td className="px-4 py-3 text-sm text-[#C0C0C0]">{order.customerName}</td>
                      <td className="px-4 py-3 text-sm text-[#D4AF37] font-semibold">৳{order.totalAmount}</td>
                      <td className="px-4 py-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[order.status] || statusColors.pending}`}>
                          {statusLabels[order.status] || "পেন্ডিং"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-[#888888]">
                        {new Date(order.createdAt).toLocaleDateString("bn-BD")}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Details */}
        {selectedOrder ? (
          <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-[#D4AF37]">অর্ডার ডিটেইলস</h2>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-[#888888] hover:text-[#C0C0C0] text-xl transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Customer Info */}
            <div className="bg-[#0A0A0A] rounded-lg p-4 mb-4 border border-[#333333]">
              <h3 className="font-semibold text-[#D4AF37] mb-2">কাস্টমার তথ্য</h3>
              <p className="text-[#C0C0C0] text-sm"><span className="text-[#888888]">নাম:</span> {selectedOrder.customerName}</p>
              <p className="text-[#C0C0C0] text-sm"><span className="text-[#888888]">ফোন:</span> {selectedOrder.phone}</p>
              <p className="text-[#C0C0C0] text-sm">
                <span className="text-[#888888]">ঠিকানা:</span>
                <span className="ml-1">{formatAddress(selectedOrder.address)}</span>
              </p>
              {selectedOrder.note && (
                <p className="text-[#C0C0C0] text-sm"><span className="text-[#888888]">নোট:</span> {selectedOrder.note}</p>
              )}
              <p className="text-[#C0C0C0] text-sm"><span className="text-[#888888]">পেমেন্ট:</span> {selectedOrder.paymentMethod}</p>
            </div>

            {/* Order Items */}
            <div className="mb-4">
              <h3 className="font-semibold text-[#D4AF37] mb-2">পণ্য সমূহ</h3>
              <div className="space-y-2">
                {selectedOrder.items?.map((item, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-[#333333] pb-2">
                    <div>
                      <p className="font-medium text-[#C0C0C0] text-sm">{item.name}</p>
                      <p className="text-sm text-[#888888]">৳{item.price} × {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-[#D4AF37]">৳{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-[#888888]">সাবটোটাল:</span>
                  <span className="text-[#C0C0C0]">৳{selectedOrder.subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#888888]">ডেলিভারি:</span>
                  <span className="text-[#C0C0C0]">৳{selectedOrder.deliveryCharge}</span>
                </div>
                <div className="flex justify-between font-bold border-t border-[#333333] pt-2">
                  <span className="text-[#C0C0C0]">মোট:</span>
                  <span className="text-[#D4AF37]">৳{selectedOrder.totalAmount}</span>
                </div>
              </div>
            </div>

            {/* Status Update */}
            <div className="mb-4">
              <h3 className="font-semibold text-[#D4AF37] mb-2">স্ট্যাটাস আপডেট</h3>
              <div className="grid grid-cols-3 gap-2">
                {["pending", "processing", "shipped", "delivered", "cancelled"].map((status) => (
                  <button
                    key={status}
                    onClick={() => updateStatus(selectedOrder._id, status)}
                    className={`py-2 px-3 rounded-lg text-xs font-medium border transition-all ${
                      selectedOrder.status === status
                        ? `${statusColors[status]} border-current`
                        : "bg-[#0A0A0A] text-[#888888] border-[#333333] hover:border-[#D4AF37] hover:text-[#D4AF37]"
                    }`}
                  >
                    {statusLabels[status]}
                  </button>
                ))}
              </div>
            </div>

            {/* Delete Button */}
            <button
              onClick={() => deleteOrder(selectedOrder._id)}
              className="w-full bg-red-500/10 text-red-400 border border-red-900 py-2.5 rounded-lg hover:bg-red-500/20 transition-all text-sm font-medium"
            >
              🗑️ অর্ডার ডিলিট করুন
            </button>
          </div>
        ) : (
          <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-6 flex items-center justify-center text-[#888888]">
            <p>অর্ডারে click করুন ডিটেইলস দেখতে</p>
          </div>
        )}
      </div>
    </div>
  );
}