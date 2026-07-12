"use client";
import { createContext, useState, useContext, useEffect, useCallback } from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("wishlist");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const fetchWishlist = useCallback(async () => {
    try {
      // ✅ Cookie থেকে Token নেওয়া হবে (auto send)
      const res = await fetch("/api/wishlist");
      const data = await res.json();
      if (data.success) {
        setWishlist(data.data || []);
        localStorage.setItem("wishlist", JSON.stringify(data.data || []));
      }
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const toggleWishlist = async (productId) => {
    // ✅ Cookie থেকে Token নেওয়া হবে (auto send)
    const current = [...wishlist];
    const pid = productId.toString();
    const index = current.indexOf(pid);
    let updated;
    if (index > -1) {
      updated = current.filter(id => id !== pid);
    } else {
      updated = [...current, pid];
    }
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));

    try {
      const res = await fetch("/api/wishlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      });
      const data = await res.json();
      if (data.success) {
        setWishlist(data.data);
        localStorage.setItem("wishlist", JSON.stringify(data.data));
        return true;
      } else {
        setWishlist(current);
        localStorage.setItem("wishlist", JSON.stringify(current));
      }
    } catch (error) {
      console.error(error);
      setWishlist(current);
      localStorage.setItem("wishlist", JSON.stringify(current));
    }
    return false;
  };

  const isWishlisted = (productId) => {
    if (!productId) return false;
    return wishlist.includes(productId.toString());
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isWishlisted, fetchWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}