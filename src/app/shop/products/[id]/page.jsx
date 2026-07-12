"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { FaHeart, FaRegHeart, FaStar, FaArrowLeft, FaMinus, FaPlus, FaShoppingCart } from "react-icons/fa";

function StarRating({ rating, onRate, interactive = false }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-0.5 xs:gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => interactive && onRate(star)}
          onMouseEnter={() => interactive && setHover(star)}
          onMouseLeave={() => interactive && setHover(0)}
          className={interactive ? "cursor-pointer" : "cursor-default"}
        >
          <FaStar
            size={interactive ? 20 : 14}
            className={star <= (hover || rating) ? "text-[#D4AF37]" : "text-[#333333]"}
          />
        </button>
      ))}
    </div>
  );
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [newRating, setNewRating] = useState(0);
  const [newComment, setNewComment] = useState("");
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

  useEffect(() => {
    if (id) {
      fetch(`/api/products/${id}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setProduct(data.data);
            if (data.data.variants && data.data.variants.length > 0) {
              setSelectedVariant(data.data.variants[0]);
            }
          }
          setLoading(false);
        });

      fetch(`/api/reviews/${id}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setReviews(data.data.reviews || []);
            setAverageRating(data.data.averageRating || 0);
            setTotalReviews(data.data.totalReviews || 0);
          }
        });
    }
  }, [id]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setReviewError("");
    setReviewSuccess("");
    const token = localStorage.getItem("adminToken");
    if (!token) { setReviewError("Review দিতে আগে login করুন!"); return; }
    if (newRating === 0) { setReviewError("Star rating দিন!"); return; }
    if (!newComment.trim()) { setReviewError("Comment লিখুন!"); return; }
    setReviewLoading(true);
    const res = await fetch(`/api/reviews/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", authorization: `Bearer ${token}` },
      body: JSON.stringify({ rating: newRating, comment: newComment }),
    });
    const data = await res.json();
    if (res.ok) {
      setReviews(data.data.reviews || []);
      setAverageRating(data.data.averageRating || 0);
      setTotalReviews(data.data.totalReviews || 0);
      setNewRating(0);
      setNewComment("");
      setReviewSuccess("✅ Review সফলভাবে দেওয়া হয়েছে!");
    } else {
      setReviewError(data.error || "Review দিতে সমস্যা হয়েছে");
    }
    setReviewLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-10 h-10 xs:w-12 xs:h-12 md:w-14 md:h-14 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-3 xs:mb-4"></div>
          <p className="text-[#C0C0C0] text-sm xs:text-base md:text-lg">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="container mx-auto px-3 xs:px-4 py-12 xs:py-16 md:py-20 text-center">
          <h1 className="text-xl xs:text-2xl md:text-3xl font-bold text-[#D4AF37] mb-3 xs:mb-4">Product not found</h1>
          <Link href="/shop" className="text-[#D4AF37] hover:text-[#F4D03F] underline transition-colors text-sm xs:text-base">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const hasVariants = product.variants && product.variants.length > 0;
  const currentPrice = hasVariants && selectedVariant ? selectedVariant.price : product.price;
  const currentStock = hasVariants && selectedVariant ? selectedVariant.stock : (product.stock || 0);
  const isOutOfStock = currentStock === 0;
  const isLowStock = currentStock > 0 && currentStock < 5;
  const wishlisted = isWishlisted(product._id);

  const hasDiscount = product.discountPrice && product.discountPrice < currentPrice;
  const displayPrice = hasDiscount ? product.discountPrice : currentPrice;
  const discountPercent = product.discountType === 'percentage'
    ? product.discountValue
    : Math.round(((currentPrice - product.discountPrice) / currentPrice) * 100);

  const handleAddToCart = () => {
    if (isOutOfStock) { alert("Sorry, this product is out of stock!"); return; }
    if (quantity > currentStock) { alert(`Only ${currentStock} items available!`); return; }
    const cartItem = {
      ...product,
      price: currentPrice,
      selectedSize: selectedVariant?.size || null,
      discountPrice: product.discountPrice || null,
      discountType: product.discountType || null,
      discountValue: product.discountValue || 0,
    };
    addToCart(cartItem, quantity);
    alert(`${quantity} x ${product.name}${selectedVariant ? ` (${selectedVariant.size})` : ''} added to cart!`);
  };

  const handleQuantityChange = (type) => {
    if (type === "decrease" && quantity > 1) setQuantity(quantity - 1);
    else if (type === "increase" && quantity < currentStock) setQuantity(quantity + 1);
    else if (type === "increase") alert(`Only ${currentStock} items available!`);
  };

  const handleWishlist = async () => {
    const token = localStorage.getItem("adminToken");
    if (!token) { alert("Wishlist এ যোগ করতে আগে login করুন!"); return; }
    await toggleWishlist(product._id);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <div className="container mx-auto px-3 xs:px-4 py-6 xs:py-8 max-w-6xl">
        {/* Back Button */}
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 xs:gap-2 text-[#888888] hover:text-[#D4AF37] mb-6 xs:mb-8 transition-colors duration-300 group text-xs xs:text-sm"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" size={12} />
          <span>Back to Shop</span>
        </Link>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 gap-6 xs:gap-8 md:gap-12 mt-2 xs:mt-4">
          {/* Image Section */}
          <div className="bg-[#1A1A1A] border border-[#333333] rounded-2xl p-4 xs:p-6 flex items-center justify-center min-h-[280px] xs:min-h-[350px] md:min-h-[400px]">
            <div className="relative w-full max-w-md h-64 xs:h-80 md:h-96">
                    <Image
            src={product.images?.[0] || "/images/logo3.png"}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-3 xs:p-4"
            priority
          />
            </div>
          </div>

          {/* Info Section */}
          <div>
            {/* Name & Wishlist */}
            <div className="flex items-start justify-between mb-3 xs:mb-4">
              <h1 className="text-xl xs:text-2xl md:text-4xl font-bold text-[#D4AF37]">{product.name}</h1>
              <button
                onClick={handleWishlist}
                className="ml-3 xs:ml-4 w-10 h-10 xs:w-12 xs:h-12 flex items-center justify-center rounded-full bg-[#1A1A1A] border border-[#333333] hover:border-[#D4AF37] transition-all duration-300 flex-shrink-0"
              >
                {wishlisted ?
                  <FaHeart className="text-red-500" size={16} /> :
                  <FaRegHeart className="text-[#888888] hover:text-[#D4AF37]" size={16} />
                }
              </button>
            </div>

            {/* Rating */}
            {totalReviews > 0 && (
              <div className="flex items-center gap-2 xs:gap-3 mb-3 xs:mb-4">
                <StarRating rating={Math.round(averageRating)} />
                <span className="text-[#C0C0C0] text-xs xs:text-sm">
                  <span className="text-[#D4AF37] font-bold">{averageRating.toFixed(1)}</span> ({totalReviews} reviews)
                </span>
              </div>
            )}

            {/* Stock Status */}
            <div className="mb-4 xs:mb-6">
              {isOutOfStock ? (
                <p className="text-red-400 font-semibold flex items-center gap-2 text-xs xs:text-sm">
                  <span className="w-1.5 h-1.5 xs:w-2 xs:h-2 bg-red-400 rounded-full"></span>
                  Out of Stock
                </p>
              ) : isLowStock ? (
                <p className="text-orange-400 font-semibold flex items-center gap-2 text-xs xs:text-sm">
                  <span className="w-1.5 h-1.5 xs:w-2 xs:h-2 bg-orange-400 rounded-full animate-pulse"></span>
                  Only {currentStock} items left!
                </p>
              ) : (
                <p className="text-green-400 font-semibold flex items-center gap-2 text-xs xs:text-sm">
                  <span className="w-1.5 h-1.5 xs:w-2 xs:h-2 bg-green-400 rounded-full"></span>
                  In Stock ({currentStock} items)
                </p>
              )}
            </div>

            {/* ✅ Price with Discount */}
            <div className="mb-4 xs:mb-6 bg-[#1A1A1A] border border-[#333333] rounded-xl p-3 xs:p-4">
              {hasDiscount ? (
                <div>
                  <div className="flex items-center gap-2 xs:gap-3 mb-1 xs:mb-2">
                    <span className="text-xl xs:text-2xl md:text-3xl font-bold text-[#D4AF37]">৳{product.discountPrice}</span>
                    <span className="text-base xs:text-lg md:text-xl text-[#666666] line-through">৳{currentPrice}</span>
                    <span className="bg-[#0A0A0A] text-[#D4AF37] text-xs xs:text-sm font-bold px-2 xs:px-3 py-0.5 xs:py-1 rounded-full border border-[#D4AF37]">
                      -{discountPercent}%
                    </span>
                  </div>
                  <p className="text-green-400 text-xs xs:text-sm">You save: ৳{(currentPrice - product.discountPrice).toFixed(2)}</p>
                </div>
              ) : (
                <p className="text-xl xs:text-2xl md:text-3xl font-bold text-[#D4AF37]">৳{currentPrice}</p>
              )}
            </div>

            {/* Variants */}
            {hasVariants && (
              <div className="mb-4 xs:mb-6">
                <h3 className="text-[#D4AF37] font-semibold mb-2 xs:mb-3 uppercase tracking-wider text-xs xs:text-sm">Sizes</h3>
                <div className="flex gap-2 xs:gap-3 flex-wrap">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.size}
                      onClick={() => { setSelectedVariant(variant); setQuantity(1); }}
                      className={`px-4 xs:px-6 py-2 xs:py-3 rounded-lg border transition-all duration-300 font-medium text-xs xs:text-sm ${
                        selectedVariant?.size === variant.size
                          ? "bg-[#D4AF37] text-[#0A0A0A] border-[#D4AF37] shadow-lg shadow-[#D4AF37]/20"
                          : "bg-[#242424] text-[#C0C0C0] border-[#333333] hover:border-[#D4AF37] hover:text-[#D4AF37]"
                      }`}
                    >
                      {variant.size} — ৳{variant.price}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-3 xs:gap-4 mb-4 xs:mb-6">
              <label className="font-semibold text-[#C0C0C0] text-xs xs:text-sm">Quantity:</label>
              <div className="flex items-center border border-[#333333] rounded-lg overflow-hidden">
                <button
                  onClick={() => handleQuantityChange("decrease")}
                  disabled={isOutOfStock}
                  className="px-3 xs:px-4 py-2 xs:py-3 bg-[#1A1A1A] text-[#C0C0C0] hover:bg-[#242424] hover:text-[#D4AF37] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaMinus size={12} />
                </button>
                <span className="px-4 xs:px-6 py-2 xs:py-3 bg-[#0A0A0A] text-[#D4AF37] font-bold border-x border-[#333333] min-w-[50px] xs:min-w-[60px] text-center text-xs xs:text-sm">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange("increase")}
                  disabled={isOutOfStock}
                  className="px-3 xs:px-4 py-2 xs:py-3 bg-[#1A1A1A] text-[#C0C0C0] hover:bg-[#242424] hover:text-[#D4AF37] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaPlus size={12} />
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`w-full py-3 xs:py-4 rounded-xl transition-all duration-300 font-bold text-sm xs:text-base md:text-lg flex items-center justify-center gap-2 xs:gap-3 transform hover:scale-[1.02] ${
                !isOutOfStock
                  ? "bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#F4D03F] shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/30"
                  : "bg-[#1A1A1A] text-[#666666] cursor-not-allowed border border-[#333333]"
              }`}
            >
              <FaShoppingCart size={16} />
              {!isOutOfStock ? `Add to Cart — ৳ ${(displayPrice * quantity).toFixed(2)}` : "Out of Stock"}
            </button>

            {/* Description */}
            <div className="mt-6 xs:mt-8 pt-4 xs:pt-6 border-t border-[#333333]">
              <h3 className="text-[#D4AF37] font-semibold mb-2 xs:mb-3 text-base xs:text-lg">Description</h3>
              <p className="text-[#888888] leading-relaxed text-xs xs:text-sm">{product.description}</p>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12 xs:mt-16 border-t border-[#333333] pt-8 xs:pt-10">
          <h2 className="text-xl xs:text-2xl md:text-3xl font-bold text-[#D4AF37] mb-6 xs:mb-8">
            Reviews ({totalReviews})
            {totalReviews > 0 && (
              <span className="ml-2 xs:ml-3 text-[#D4AF37] text-base xs:text-lg">
                ★ {averageRating.toFixed(1)}
              </span>
            )}
          </h2>

          {/* Review Form */}
          <div className="bg-[#1A1A1A] border border-[#333333] rounded-2xl p-4 xs:p-6 mb-6 xs:mb-8">
            <h3 className="text-[#D4AF37] font-semibold mb-3 xs:mb-4 text-base xs:text-lg">আপনার Review দিন</h3>
            {reviewError && (
              <p className="text-red-400 text-xs xs:text-sm mb-2 xs:mb-3 bg-red-400 bg-opacity-10 p-2.5 xs:p-3 rounded-lg border border-red-900">
                {reviewError}
              </p>
            )}
            {reviewSuccess && (
              <p className="text-green-400 text-xs xs:text-sm mb-2 xs:mb-3 bg-green-400 bg-opacity-10 p-2.5 xs:p-3 rounded-lg border border-green-900">
                {reviewSuccess}
              </p>
            )}
            <form onSubmit={handleSubmitReview} className="space-y-3 xs:space-y-4">
              <div>
                <label className="block text-[#C0C0C0] text-xs xs:text-sm font-medium mb-1.5 xs:mb-2">Rating</label>
                <StarRating rating={newRating} onRate={setNewRating} interactive={true} />
              </div>
              <div>
                <label className="block text-[#C0C0C0] text-xs xs:text-sm font-medium mb-1.5 xs:mb-2">Comment</label>
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="আপনার মতামত লিখুন..."
                  className="w-full p-2.5 xs:p-3 bg-[#242424] border border-[#333333] focus:border-[#D4AF37] rounded-lg text-xs xs:text-sm text-[#C0C0C0] placeholder-[#888888] outline-none transition-all"
                  rows="3"
                />
              </div>
              <button
                type="submit"
                disabled={reviewLoading}
                className="bg-[#D4AF37] text-[#0A0A0A] font-bold px-4 xs:px-6 py-2.5 xs:py-3 rounded-lg hover:bg-[#F4D03F] transition-all disabled:opacity-50 disabled:cursor-not-allowed text-xs xs:text-sm"
              >
                {reviewLoading ? "Submit হচ্ছে..." : "Review Submit করুন"}
              </button>
            </form>
          </div>

          {/* Reviews List */}
          {reviews.length === 0 ? (
            <p className="text-[#888888] text-center py-6 xs:py-8 text-xs xs:text-sm">এখনো কোনো review নেই।</p>
          ) : (
            <div className="space-y-3 xs:space-y-4">
              {reviews.map((review, i) => (
                <div key={i} className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-4 xs:p-5 hover:border-[#444444] transition-colors">
                  <div className="flex items-center justify-between mb-2 xs:mb-3">
                    <div className="flex items-center gap-2 xs:gap-3">
                      <div className="w-8 h-8 xs:w-10 xs:h-10 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#0A0A0A] font-bold text-xs xs:text-sm">
                        {review.userName?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-[#C0C0C0] text-xs xs:text-sm">{review.userName}</p>
                        <p className="text-[10px] xs:text-xs text-[#888888]">
                          {new Date(review.createdAt).toLocaleDateString("bn-BD")}
                        </p>
                      </div>
                    </div>
                    <StarRating rating={review.rating} />
                  </div>
                  <p className="text-[#888888] text-xs xs:text-sm mt-2 xs:mt-3">{review.comment}</p>
                  {review.adminReply?.message && (
                    <div className="mt-3 xs:mt-4 bg-[#0A0A0A] border-l-4 border-[#D4AF37] p-3 xs:p-4 rounded-r-lg">
                      <p className="text-[10px] xs:text-xs font-bold text-[#D4AF37] mb-1">🏪 Shop এর পক্ষ থেকে উত্তর:</p>
                      <p className="text-xs xs:text-sm text-[#C0C0C0]">{review.adminReply.message}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}