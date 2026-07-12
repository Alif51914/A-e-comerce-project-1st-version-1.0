"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { FaHeart, FaShoppingBag, FaTrash } from "react-icons/fa";

export default function WishlistPage() {
  const { wishlist, toggleWishlist, fetchWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  useEffect(() => {
    if (wishlist.length === 0) {
      setProducts([]);
      setLoading(false);
      return;
    }

    const fetchProducts = async () => {
      setLoading(true);
      try {
        const productPromises = wishlist.map(async (id) => {
          const res = await fetch(`/api/products/${id}`);
          const data = await res.json();
          return data.success ? data.data : null;
        });
        const results = await Promise.all(productPromises);
        setProducts(results.filter(Boolean));
      } catch (error) {
        console.error("Error fetching wishlist products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [wishlist]);

  const handleRemove = async (productId) => {
    await toggleWishlist(productId);
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    alert(`${product.name} added to cart!`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-10 h-10 xs:w-12 xs:h-12 md:w-14 md:h-14 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-3 xs:mb-4"></div>
          <p className="text-[#C0C0C0] text-sm xs:text-base md:text-lg">Loading wishlist...</p>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="container mx-auto px-3 xs:px-4 py-12 xs:py-16 md:py-20 text-center">
          <div className="text-5xl xs:text-6xl md:text-7xl mb-4 xs:mb-6">❤️</div>
          <h1 className="text-xl xs:text-2xl md:text-3xl font-bold text-[#D4AF37] mb-3 xs:mb-4">আপনার উইশলিস্ট খালি</h1>
          <p className="text-[#888888] mb-6 xs:mb-8 text-sm xs:text-base md:text-lg">
            আপনার পছন্দের পণ্য সংরক্ষণ করুন
          </p>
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
          <h1 className="text-xl xs:text-2xl md:text-4xl font-bold text-[#D4AF37] flex items-center gap-2 xs:gap-3">
            <FaHeart className="text-red-500" size={24} />
            আমার উইশলিস্ট
            <span className="text-[#888888] text-sm xs:text-base md:text-lg ml-2 xs:ml-3">
              ({products.length} টি পণ্য)
            </span>
          </h1>
          <div className="w-16 xs:w-20 h-1 bg-[#D4AF37] mt-2 xs:mt-3"></div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 xs:gap-4 md:gap-6">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-[#1A1A1A] border border-[#333333] hover:border-[#D4AF37] rounded-xl p-3 xs:p-4 shadow-lg hover:shadow-[0_4px_20px_rgba(212,175,55,0.15)] transition-all duration-300 transform hover:-translate-y-1 relative group"
            >
              {/* Remove Button */}
              <button
                onClick={() => handleRemove(product._id)}
                className="absolute top-2 xs:top-3 right-2 xs:right-3 z-10 bg-[#0A0A0A] text-red-400 hover:text-red-300 p-1.5 xs:p-2 rounded-full border border-red-900 transition-all duration-300"
              >
                <FaTrash size={12} />
              </button>

              {/* Product Image - sizes যোগ করা হয়েছে */}
              <Link href={`/shop/products/${product._id}`}>
                <div className="relative w-full h-36 xs:h-44 md:h-48 mb-3 xs:mb-4 bg-[#0A0A0A] rounded-lg overflow-hidden">
                  <Image
                    src={product.images?.[0] || "/images/logo3.png"}
                    alt={product.name || "Product"}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-contain p-3 xs:p-4 group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </Link>

              {/* Product Info */}
              <Link href={`/shop/products/${product._id}`}>
                <h3 className="font-bold text-[#D4AF37] hover:text-[#F4D03F] transition-colors duration-300 mb-1 text-sm xs:text-base">
                  {product.name || "Unnamed Product"}
                </h3>
              </Link>

              {/* Price */}
              <p className="text-[#D4AF37] font-bold text-base xs:text-lg mt-1 xs:mt-2 mb-2 xs:mb-3">
                ৳{product.price}
              </p>

              {/* Add to Cart Button */}
              <button
                onClick={() => handleAddToCart(product)}
                className="w-full bg-[#D4AF37] text-[#0A0A0A] font-bold px-3 xs:px-4 py-2 xs:py-3 rounded-lg hover:bg-[#F4D03F] transition-all duration-300 transform hover:scale-[1.02] uppercase tracking-wider text-[10px] xs:text-sm"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}