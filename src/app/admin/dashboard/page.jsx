"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    users: 0,
    orders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        router.push("/login");
        return;
      }

      // ✅ সব API কল টোকেন সহ
      const [productsRes, categoriesRes, usersRes, ordersRes] = await Promise.all([
        fetch("/api/products", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("/api/categories", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("/api/auth/users", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("/api/orders", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      // ✅ 401 চেক করুন
      if (usersRes.status === 401 || productsRes.status === 401) {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("user");
        router.push("/login");
        return;
      }

      const productsData = await productsRes.json();
      const categoriesData = await categoriesRes.json();
      const usersData = await usersRes.json();
      const ordersData = await ordersRes.json();

      setStats({
        products: productsData.data?.length || 0,
        categories: categoriesData.data?.length || 0,
        users: usersData.data?.length || 0,
        orders: ordersData.data?.length || 0,
      });
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-10 h-10 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-3"></div>
          <p className="text-[#C0C0C0]">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-[#D4AF37]">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl shadow p-6">
          <div className="text-3xl font-bold text-blue-400">{stats.products}</div>
          <div className="text-[#888888]">Total Products</div>
        </div>
        <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl shadow p-6">
          <div className="text-3xl font-bold text-green-400">{stats.categories}</div>
          <div className="text-[#888888]">Categories</div>
        </div>
        <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl shadow p-6">
          <div className="text-3xl font-bold text-purple-400">{stats.users}</div>
          <div className="text-[#888888]">Users</div>
        </div>
        <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl shadow p-6">
          <div className="text-3xl font-bold text-orange-400">{stats.orders}</div>
          <div className="text-[#888888]">Orders</div>
        </div>
      </div>
    </div>
  );
}