"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLayout({ children }) {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        // ✅ Cookie থেকে User Data Fetch করুন
        const res = await fetch("/api/auth/user");
        const data = await res.json();

        if (data.success && data.data?.role === "admin") {
          setIsAdmin(true);
        } else {
          router.push("/");
        }
      } catch (error) {
        console.error("Error checking admin:", error);
        router.push("/");
      } finally {
        setChecking(false);
      }
    };

    checkAdmin();
  }, []);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0A0A0A]">
        <div className="text-center">
          <div className="inline-block w-10 h-10 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-2"></div>
          <p className="text-[#888888]">Checking authorization...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-[#0A0A0A]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1A1A1A] border-r border-[#333333] text-white min-h-screen sticky top-0">
        <div className="p-4 text-xl font-bold text-[#D4AF37] border-b border-[#333333]">
          Admin Panel
        </div>
        <nav className="p-4 space-y-1">
          <Link href="/admin" className="flex items-center gap-3 py-2.5 px-4 hover:bg-[#242424] rounded-lg transition-colors text-[#C0C0C0] hover:text-[#D4AF37]">
            <span>📊</span> Dashboard
          </Link>
          <Link href="/admin/products" className="flex items-center gap-3 py-2.5 px-4 hover:bg-[#242424] rounded-lg transition-colors text-[#C0C0C0] hover:text-[#D4AF37]">
            <span>📦</span> Products
          </Link>
          <Link href="/admin/categories" className="flex items-center gap-3 py-2.5 px-4 hover:bg-[#242424] rounded-lg transition-colors text-[#C0C0C0] hover:text-[#D4AF37]">
            <span>🏷️</span> Categories
          </Link>
          <Link href="/admin/orders" className="flex items-center gap-3 py-2.5 px-4 hover:bg-[#242424] rounded-lg transition-colors text-[#C0C0C0] hover:text-[#D4AF37]">
            <span>🛒</span> Orders
          </Link>
          <Link href="/admin/users" className="flex items-center gap-3 py-2.5 px-4 hover:bg-[#242424] rounded-lg transition-colors text-[#C0C0C0] hover:text-[#D4AF37]">
            <span>👥</span> Users
          </Link>
          <Link href="/admin/blogs" className="flex items-center gap-3 py-2.5 px-4 hover:bg-[#242424] rounded-lg transition-colors text-[#C0C0C0] hover:text-[#D4AF37]">
            <span>📝</span> Blogs
          </Link>
          <Link href="/admin/reviews" className="flex items-center gap-3 py-2.5 px-4 hover:bg-[#242424] rounded-lg transition-colors text-[#C0C0C0] hover:text-[#D4AF37]">
            <span>⭐</span> Reviews
          </Link>
          <Link href="/admin/coupons" className="flex items-center gap-3 py-2.5 px-4 hover:bg-[#242424] rounded-lg transition-colors text-[#C0C0C0] hover:text-[#D4AF37]">
            <span>🎫</span> Coupons
          </Link>
          <Link href="/admin/discounts" className="flex items-center gap-3 py-2.5 px-4 hover:bg-[#242424] rounded-lg transition-colors text-[#C0C0C0] hover:text-[#D4AF37]">
            <span>🏷️</span> Discounts
          </Link>
          <Link href="/admin/settings" className="flex items-center gap-3 py-2.5 px-4 hover:bg-[#242424] rounded-lg transition-colors text-[#C0C0C0] hover:text-[#D4AF37]">
            <span>⚙️</span> Settings
          </Link>

          <button
            onClick={async () => {
              // ✅ Logout API Call (Cookie Clear)
              await fetch("/api/auth/logout", { method: "POST" });
              router.push("/");
            }}
            className="flex items-center gap-3 w-full text-left py-2.5 px-4 hover:bg-[#242424] rounded-lg transition-colors mt-4 border-t border-[#333333] pt-4 text-red-400 hover:text-red-300"
          >
            <span>🚪</span> Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {children}
      </main>
    </div>
  );
}