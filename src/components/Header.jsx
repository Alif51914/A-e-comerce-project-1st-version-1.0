"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaUser, FaHeart, FaShoppingCart, FaSearch } from "react-icons/fa";
import LoginForm from "@/components/LoginForm";
import SignupForm from "@/components/SignupForm";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function Header() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [mounted, setMounted] = useState(true);
  const dropdownRef = useRef(null);
  const { totalItems, totalPrice } = useCart();
  const { wishlist } = useWishlist();
  const router = useRouter();

  // Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const searchRef = useRef(null);

  // ✅ Cookie থেকে User Data Fetch করুন
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/user");
        const data = await res.json();
        if (data.success) {
          setUser(data.data);
        }
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };
    fetchUser();
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearchDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Search logic
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setShowSearchDropdown(false);
      return;
    }

    const timeout = setTimeout(async () => {
      setSearchLoading(true);
      try {
        const res = await fetch(`/api/products?search=${searchQuery}`);
        const data = await res.json();
        setSearchResults(data.data?.slice(0, 5) || []);
        setShowSearchDropdown(true);
      } catch (error) {
        console.error(error);
      }
      setSearchLoading(false);
    }, 400);

    return () => clearTimeout(timeout);
  }, [searchQuery]);

  const handleLoginSuccess = async () => {
    // ✅ Cookie থেকে User Data Fetch করুন
    try {
      const res = await fetch("/api/auth/user");
      const data = await res.json();
      if (data.success) {
        setUser(data.data);
      }
    } catch (error) {
      console.error("Error fetching user:", error);
    }
    setShowLogin(false);
  };

  const handleLogout = async () => {
    // ✅ Logout API কল করুন (Cookie Clear হবে)
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setShowDropdown(false);
    window.location.href = "/";
  };

  const handleProductClick = (id) => {
    setShowSearchDropdown(false);
    setSearchQuery("");
    router.push(`/shop/products/${id}`);
  };

  return (
    <>
      <header className="flex items-center px-2 xs:px-3 md:px-6 py-2 xs:py-3 bg-[#0A0A0A] border-b border-[#333333] w-full sticky top-0 z-50 backdrop-blur-lg bg-opacity-95">

        {/* Logo */}
        <div className="flex-shrink-0 border-2 border-[#D4AF37] rounded-xl overflow-hidden" style={{width: "40px", height: "40px"}}>
          <Image
            src="/images/logo4.png"
            alt="ARI-J"
            width={300}
            height={300}
            style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center" }}
            priority
          />
        </div>

        {/* Search Box */}
        <div className="flex-1 mx-2 xs:mx-3 md:mx-6 min-w-0" ref={searchRef}>
          <div className="relative">
            <FaSearch className="absolute left-3 xs:left-4 top-1/2 -translate-y-1/2 text-[#888888] w-3 h-3 xs:w-4 xs:h-4 z-10" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1A1A1A] border border-[#333333] focus:border-[#D4AF37] rounded-full pl-8 xs:pl-10 pr-3 py-2 xs:py-2.5 text-xs xs:text-sm md:text-base text-[#C0C0C0] placeholder-[#888888] outline-none transition-all duration-300 focus:shadow-[0_0_10px_rgba(212,175,55,0.1)]"
            />

            {/* Search Dropdown */}
            {showSearchDropdown && (
              <div className="absolute top-10 xs:top-12 left-0 right-0 bg-[#1A1A1A] border border-[#333333] rounded-xl shadow-2xl z-[9999] overflow-hidden">

                {searchLoading ? (
                  <div className="p-3 xs:p-4 text-center text-[#888888] text-xs xs:text-sm">
                    খুঁজছি...
                  </div>
                ) : searchResults.length === 0 ? (
                  <div className="p-3 xs:p-4 text-center text-[#888888] text-xs xs:text-sm">
                    কোনো product পাওয়া যায়নি
                  </div>
                ) : (
                  searchResults.map((product) => (
                    <div
                      key={product._id}
                      onClick={() => handleProductClick(product._id)}
                      className="flex items-center gap-2 xs:gap-3 px-3 xs:px-4 py-2 xs:py-3 hover:bg-[#242424] cursor-pointer border-b border-[#2A2A2A] last:border-0 transition-all duration-200"
                    >
                      {/* Product Image */}
                      <div className="w-8 h-8 xs:w-10 xs:h-10 rounded-lg overflow-hidden flex-shrink-0 bg-[#0A0A0A]">
                        <Image
                          src={product.images?.[0] || '/images/logo2.jpeg'}
                          alt={product.name}
                          width={40}
                          height={40}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[#C0C0C0] text-xs xs:text-sm font-medium truncate">
                          {product.name}
                        </p>
                        <p className="text-[#D4AF37] text-[10px] xs:text-xs">
                          ৳{product.price}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-2 xs:gap-3 md:gap-5 text-[#C0C0C0]">

          {/* User Icon with Dropdown */}
          {mounted && user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-1 hover:text-[#D4AF37] transition-colors duration-300 focus:outline-none"
              >
                <div className="w-7 h-7 xs:w-9 xs:h-9 rounded-full bg-[#D4AF37] text-[#0A0A0A] flex items-center justify-center text-xs xs:text-sm font-bold border-2 border-[#D4AF37] hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all duration-300">
                  {user.name ? user.name.charAt(0).toUpperCase() : <FaUser size={12} />}
                </div>
              </button>

              {showDropdown && (
                <div className="fixed right-2 xs:right-4 top-14 xs:top-16 w-48 xs:w-56 rounded-xl shadow-2xl z-[9999] overflow-hidden border border-[#333333] bg-[#1A1A1A] animate-slide-down">
                  <div className="p-3 xs:p-4 border-b border-[#333333] bg-[#0A0A0A]">
                    <div className="flex items-center gap-2 xs:gap-3">
                      <div className="w-8 h-8 xs:w-10 xs:h-10 rounded-full bg-[#D4AF37] text-[#0A0A0A] flex items-center justify-center font-bold text-base xs:text-lg">
                        {user.name?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-xs xs:text-sm text-[#D4AF37]">{user.name || "User"}</p>
                        <p className="text-[10px] xs:text-xs text-[#888888] mt-0.5">{user.email || ""}</p>
                      </div>
                    </div>
                  </div>

                  <Link href="/profile" onClick={() => setShowDropdown(false)} className="flex items-center gap-2 xs:gap-3 px-3 xs:px-4 py-2 xs:py-3 text-[#C0C0C0] hover:text-[#D4AF37] hover:bg-[#242424] transition-all duration-200 text-xs xs:text-sm border-b border-[#2A2A2A]">
                    👤 Profile
                  </Link>
                  <Link href="/profile" onClick={() => setShowDropdown(false)} className="flex items-center gap-2 xs:gap-3 px-3 xs:px-4 py-2 xs:py-3 text-[#C0C0C0] hover:text-[#D4AF37] hover:bg-[#242424] transition-all duration-200 text-xs xs:text-sm border-b border-[#2A2A2A]">
                    📦 Orders
                  </Link>
                  <Link href="/wishlist" onClick={() => setShowDropdown(false)} className="flex items-center gap-2 xs:gap-3 px-3 xs:px-4 py-2 xs:py-3 text-[#C0C0C0] hover:text-[#D4AF37] hover:bg-[#242424] transition-all duration-200 text-xs xs:text-sm border-b border-[#2A2A2A]">
                    ❤️ Wishlist {wishlist.length > 0 && `(${wishlist.length})`}
                  </Link>

                  {user.role === "admin" && (
                    <Link href="/admin" onClick={() => setShowDropdown(false)} className="flex items-center gap-2 xs:gap-3 px-3 xs:px-4 py-2 xs:py-3 text-[#D4AF37] hover:bg-[#242424] transition-all duration-200 text-xs xs:text-sm border-b border-[#2A2A2A]">
                      ⚙️ Admin Panel
                    </Link>
                  )}

                  <button onClick={handleLogout} className="flex items-center gap-2 xs:gap-3 px-3 xs:px-4 py-2 xs:py-3 text-red-400 hover:text-red-300 hover:bg-[#1A0000] transition-all duration-200 text-xs xs:text-sm w-full text-left border-0 cursor-pointer">
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button aria-label="Account" className="hover:text-[#D4AF37] transition-colors duration-300" onClick={() => setShowLogin(true)}>
              <FaUser size={16} />
            </button>
          )}

          {/* Wishlist Icon */}
          <Link href="/wishlist" aria-label="Wishlist" className="relative hover:text-[#D4AF37] transition-colors duration-300">
            <FaHeart size={16} />
            {mounted && wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-[#0A0A0A] text-[10px] rounded-full w-4 h-4 xs:w-5 xs:h-5 flex items-center justify-center font-bold">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link href="/cart" aria-label="Cart" className="flex items-center gap-1 xs:gap-2 hover:text-[#D4AF37] transition-colors duration-300 relative bg-[#1A1A1A] border border-[#333333] hover:border-[#D4AF37] rounded-full px-2 xs:px-3 py-1 xs:py-1.5">
            <FaShoppingCart size={16} />
            <span className="font-medium text-[#D4AF37] text-[10px] xs:text-sm hidden xs:inline">৳{totalPrice.toLocaleString()}</span>
            {mounted && totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-[#0A0A0A] text-[10px] rounded-full w-4 h-4 xs:w-5 xs:h-5 flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </header>

      {/* Login Popup */}
      {showLogin && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center backdrop-blur-md" onClick={(e) => { if (e.target === e.currentTarget) setShowLogin(false); }}>
          <div className="bg-[#1A1A1A] border border-[#333333] rounded-2xl p-4 xs:p-6 w-full max-w-xs xs:max-w-md mx-3 xs:mx-4 animate-scale-in shadow-[0_0_30px_rgba(212,175,55,0.15)]">
            <div className="flex justify-between items-center mb-4 xs:mb-6">
              <h2 className="text-xl xs:text-2xl font-bold text-[#D4AF37]">Login</h2>
              <button onClick={() => setShowLogin(false)} className="text-[#888888] hover:text-[#D4AF37] text-xl xs:text-2xl transition-colors duration-300">✕</button>
            </div>
            <LoginForm onSuccess={handleLoginSuccess} />
            <div className="mt-4 xs:mt-6 text-xs xs:text-sm text-center">
              <span className="text-[#888888]">Don&apos;t have an account?</span>{" "}
              <button className="text-[#D4AF37] hover:text-[#F4D03F] underline font-medium transition-colors duration-300" onClick={() => { setShowLogin(false); setShowSignup(true); }}>Signup</button>
            </div>
          </div>
        </div>
      )}

      {/* Signup Popup */}
      {showSignup && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center backdrop-blur-md" onClick={(e) => { if (e.target === e.currentTarget) setShowSignup(false); }}>
          <div className="bg-[#1A1A1A] border border-[#333333] rounded-2xl p-4 xs:p-6 w-full max-w-xs xs:max-w-md mx-3 xs:mx-4 animate-scale-in shadow-[0_0_30px_rgba(212,175,55,0.15)]">
            <div className="flex justify-between items-center mb-4 xs:mb-6">
              <h2 className="text-xl xs:text-2xl font-bold text-[#D4AF37]">Signup</h2>
              <button onClick={() => setShowSignup(false)} className="text-[#888888] hover:text-[#D4AF37] text-xl xs:text-2xl transition-colors duration-300">✕</button>
            </div>
            <SignupForm />
            <div className="mt-4 xs:mt-6 text-xs xs:text-sm text-center">
              <span className="text-[#888888]">Already have an account?</span>{" "}
              <button className="text-[#D4AF37] hover:text-[#F4D03F] underline font-medium transition-colors duration-300" onClick={() => { setShowSignup(false); setShowLogin(true); }}>Login</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}