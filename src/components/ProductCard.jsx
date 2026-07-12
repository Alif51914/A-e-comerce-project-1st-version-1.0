'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { useWishlist } from '@/context/WishlistContext';

export default function ProductCard({ product }) {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id || product._id);

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const token = localStorage.getItem("adminToken");
    if (!token) {
      alert("Wishlist এ যোগ করতে আগে login করুন!");
      return;
    }
    await toggleWishlist(product.id || product._id);
  };

  // ✅ ডিসকাউন্ট চেক
  const hasDiscount =
    product.discountType &&
    product.discountValue > 0 &&
    product.discountPrice &&
    product.discountPrice < product.price;

  const discountPercentage =
    product.discountType === "percentage"
      ? product.discountValue
      : Math.round(((product.price - product.discountPrice) / product.price) * 100);

  return (
    <Link
      href={`/shop/products/${product.id || product._id}`}
      className="bg-[#1A1A1A] border border-[#333333] hover:border-[#D4AF37] rounded-xl overflow-hidden shadow-lg hover:shadow-[0_4px_20px_rgba(212,175,55,0.2)] transition-all duration-300 transform hover:-translate-y-2 group block relative"
    >
      {/* Wishlist Heart Button */}
      <button
        onClick={handleWishlist}
        className="absolute top-2 xs:top-3 right-2 xs:right-3 z-10 w-7 h-7 xs:w-9 xs:h-9 bg-[#0A0A0A] border border-[#333333] hover:border-[#D4AF37] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300"
      >
        {wishlisted ? (
          <FaHeart className="text-red-500" size={12} />
        ) : (
          <FaRegHeart className="text-[#888888] hover:text-[#D4AF37]" size={12} />
        )}
      </button>

      {/* ✅ Discount Badge */}
      {hasDiscount && (
        <div className="absolute top-2 xs:top-3 left-2 xs:left-3 z-10 bg-[#0A0A0A] text-[#D4AF37] text-[10px] xs:text-xs font-bold px-2 xs:px-3 py-1 xs:py-1.5 rounded-full border border-[#D4AF37]">
          -{discountPercentage}%
        </div>
      )}

      {/* ✅ ইমেজ সেকশন - sizes যোগ করা হয়েছে */}
      <div className="relative w-full bg-[#0A0A0A] overflow-hidden aspect-square">
        <Image
          src={product.images?.[0] || "/images/logo3.png"}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-0.5 group-hover:scale-105 transition-transform duration-500"
          priority={false}
          onError={(e) => {
            const parent = e.target.parentElement;
            if (parent) {
              parent.innerHTML = `
                <div class="text-center p-4">
                  <span class="text-3xl xs:text-4xl">🖼️</span>
                  <p class="text-[#888888] text-[10px] xs:text-xs mt-2">${product.name}</p>
                </div>
              `;
            }
          }}
        />

        {/* হোভার ওভারলে */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      </div>

      {/* কন্টেন্ট */}
      <div className="p-3 xs:p-4">
        <h3 className="font-bold text-sm xs:text-base text-[#D4AF37] group-hover:text-[#F4D03F] transition-colors duration-300 line-clamp-1">
          {product.name}
        </h3>

        {product.arabicName && (
          <p className="text-[#888888] text-[10px] xs:text-xs mt-1 line-clamp-1">
            {product.arabicName}
          </p>
        )}

        {product.details && (
          <div className="mt-1 xs:mt-2">
            {product.details.slice(0, 2).map((detail, index) => (
              <p key={index} className="text-[#888888] text-[10px] xs:text-xs mt-0.5 line-clamp-1">
                {detail}
              </p>
            ))}
          </div>
        )}

        {/* ✅ Price Section with Discount */}
        {product.price && (
          <div className="mt-2 xs:mt-3 pt-2 xs:pt-3 border-t border-[#333333]">
            {hasDiscount ? (
              <div className="flex items-center gap-1 xs:gap-2 flex-wrap">
                <span className="text-base xs:text-lg font-bold text-[#D4AF37]">
                  ৳{product.discountPrice}
                </span>
                <span className="text-xs xs:text-sm text-[#666666] line-through">
                  ৳{product.price}
                </span>
                <span className="text-[10px] xs:text-xs text-[#888888] ml-auto">
                  Save {discountPercentage}%
                </span>
              </div>
            ) : (
              <p className="text-base xs:text-lg font-bold text-[#D4AF37]">
                ৳{product.price}
              </p>
            )}
          </div>
        )}

        {product.badge && (
          <span className="inline-block mt-1 xs:mt-2 text-[10px] xs:text-xs bg-[#D4AF37] bg-opacity-10 text-[#D4AF37] border border-[#D4AF37] border-opacity-30 px-1.5 xs:px-2 py-0.5 xs:py-1 rounded">
            {product.badge}
          </span>
        )}

        {/* স্টক ইন্ডিকেটর */}
        {product.stock !== undefined && product.stock <= 5 && product.stock > 0 && (
          <p className="text-[10px] xs:text-xs text-orange-400 mt-1 xs:mt-2">
            Only {product.stock} left in stock
          </p>
        )}

        {product.stock === 0 && (
          <p className="text-[10px] xs:text-xs text-red-400 mt-1 xs:mt-2">Out of stock</p>
        )}
      </div>
    </Link>
  );
}