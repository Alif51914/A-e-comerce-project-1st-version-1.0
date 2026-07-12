'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { FaTrash, FaShoppingCart, FaArrowLeft, FaShoppingBag } from 'react-icons/fa';

export default function CartPage() {
  const { cartItems, totalItems, totalPrice, totalDiscount, removeFromCart, updateQuantity, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="container mx-auto px-3 xs:px-4 py-12 xs:py-16 md:py-20 text-center">
          <div className="text-5xl xs:text-6xl md:text-7xl mb-4 xs:mb-6">🛒</div>
          <h1 className="text-xl xs:text-2xl md:text-3xl font-bold text-[#D4AF37] mb-3 xs:mb-4">আপনার কার্ট খালি</h1>
          <p className="text-[#888888] mb-6 xs:mb-8 text-sm xs:text-base md:text-lg">শপিং শুরু করতে পণ্য যোগ করুন</p>
          <Link
            href="/shop"
            style={{ color: '#000000' }}
            className="inline-flex items-center gap-1.5 xs:gap-2 bg-[#D4AF37] font-bold px-5 xs:px-8 py-3 xs:py-4 rounded-xl hover:bg-[#F4D03F] transition-all duration-300 shadow-lg shadow-[#D4AF37]/20 text-xs xs:text-sm"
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
        <div className="flex items-center justify-between mb-6 xs:mb-8 md:mb-10">
          <h1 className="text-xl xs:text-2xl md:text-4xl font-bold text-[#D4AF37]">
            আপনার কার্ট
            <span className="text-[#888888] text-sm xs:text-base md:text-lg ml-2 xs:ml-3">({totalItems} টি পণ্য)</span>
          </h1>
          <Link
            href="/shop"
            className="hidden md:inline-flex items-center gap-2 text-[#888888] hover:text-[#D4AF37] transition-colors text-sm"
          >
            <FaArrowLeft size={14} />
            শপিং চালিয়ে যান
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 xs:gap-8">
          {/* কার্ট আইটেম লিস্ট */}
          <div className="lg:col-span-2 space-y-3 xs:space-y-4">
            {cartItems.map((item) => {
              const hasDiscount = item.discountPrice && item.discountPrice < item.price;
              const itemPrice = hasDiscount ? item.discountPrice : item.price;
              const itemTotal = itemPrice * item.quantity;
              const originalTotal = item.price * item.quantity;

              return (
                <div
                  key={item.id || item._id}
                  className="flex flex-col sm:flex-row gap-3 xs:gap-4 bg-[#1A1A1A] border border-[#333333] hover:border-[#444444] rounded-xl p-3 xs:p-4 transition-all duration-300"
                >
                  {/* ইমেজ - sizes যোগ করা হয়েছে */}
                  <div className="relative w-full sm:w-20 xs:sm:w-24 h-20 xs:h-24 bg-[#0A0A0A] rounded-lg overflow-hidden flex-shrink-0 border border-[#333333]">
                    <Image
                      src={item.images?.[0] || '/images/logo2.jpeg'}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 20vw"
                      className="object-contain p-1.5 xs:p-2"
                    />
                  </div>

                  {/* তথ্য */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#D4AF37] text-sm xs:text-base md:text-lg mb-1.5 xs:mb-2">{item.name}</h3>

                    {hasDiscount ? (
                      <div className="flex items-center gap-1.5 xs:gap-2 mb-2 xs:mb-3 flex-wrap">
                        <span className="text-[#D4AF37] font-bold text-base xs:text-lg">৳{itemPrice}</span>
                        <span className="text-[#666666] line-through text-xs xs:text-sm">৳{item.price}</span>
                        <span className="bg-[#0A0A0A] text-[#D4AF37] text-[10px] xs:text-xs font-bold px-1.5 xs:px-2 py-0.5 rounded-full border border-[#D4AF37]">
                          -{item.discountType === 'percentage'
                            ? item.discountValue
                            : Math.round(((item.price - itemPrice) / item.price) * 100)}%
                        </span>
                      </div>
                    ) : (
                      <p className="text-[#D4AF37] font-bold text-base xs:text-lg mb-2 xs:mb-3">৳{item.price}</p>
                    )}

                    <div className="flex items-center gap-2 xs:gap-3">
                      <label className="text-[#888888] text-xs xs:text-sm">পরিমাণ:</label>
                      <select
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id || item._id, parseInt(e.target.value))}
                        className="bg-[#242424] border border-[#333333] focus:border-[#D4AF37] rounded-lg px-2 xs:px-3 py-1 xs:py-1.5 text-xs xs:text-sm text-[#C0C0C0] outline-none transition-all"
                      >
                        {[1,2,3,4,5,6,7,8,9,10].map((num) => (
                          <option key={num} value={num}>{num}</option>
                        ))}
                      </select>
                      <button
                        onClick={() => removeFromCart(item.id || item._id)}
                        className="text-red-400 hover:text-red-300 text-xs xs:text-sm ml-auto flex items-center gap-1 xs:gap-1.5 transition-colors"
                      >
                        <FaTrash size={11} />
                        রিমুভ
                      </button>
                    </div>
                  </div>

                  {/* মোট প্রাইস */}
                  <div className="text-right flex-shrink-0 sm:mt-0 mt-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#2A2A2A]">
                    <p className="text-[#888888] text-xs mb-0.5 xs:mb-1">মোট</p>
                    {hasDiscount ? (
                      <>
                        <p className="text-[#D4AF37] font-bold text-base xs:text-lg">৳{itemTotal}</p>
                        <p className="text-[#666666] line-through text-[10px] xs:text-xs">৳{originalTotal}</p>
                      </>
                    ) : (
                      <p className="text-[#D4AF37] font-bold text-base xs:text-lg">৳{itemTotal}</p>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Clear Cart Button */}
            <button
              onClick={clearCart}
              className="w-full bg-transparent border border-red-900 text-red-400 py-2.5 xs:py-3 rounded-xl hover:bg-red-900 hover:bg-opacity-20 transition-all duration-300 text-xs xs:text-sm font-medium"
            >
              🗑️ কার্ট খালি করুন
            </button>
          </div>

          {/* অর্ডার সামারি */}
          <div className="bg-[#1A1A1A] border border-[#333333] rounded-2xl p-4 xs:p-6 h-fit lg:sticky lg:top-24">
            <h2 className="text-lg xs:text-xl font-bold text-[#D4AF37] mb-4 xs:mb-6">অর্ডার সামারি</h2>

            <div className="space-y-2 xs:space-y-3 border-b border-[#333333] pb-4 xs:pb-5">
              <div className="flex justify-between text-[#C0C0C0] text-xs xs:text-sm">
                <span>মোট পণ্য:</span>
                <span className="text-[#D4AF37] font-semibold">{totalItems} টি</span>
              </div>
              <div className="flex justify-between text-[#C0C0C0] text-xs xs:text-sm">
                <span>মোট মূল্য:</span>
                <span>৳ {totalPrice.toLocaleString()}</span>
              </div>
              {totalDiscount > 0 && (
                <div className="flex justify-between text-green-400 text-xs xs:text-sm">
                  <span>ডিসকাউন্ট:</span>
                  <span>-৳ {totalDiscount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-[#C0C0C0] text-xs xs:text-sm">
                <span>ডেলিভারি চার্জ:</span>
                <span>৳ 60</span>
              </div>
            </div>

            <div className="flex justify-between font-bold mt-4 xs:mt-5 pb-4 xs:pb-5 border-b border-[#333333]">
              <span className="text-[#C0C0C0] text-sm xs:text-base">মোট পরিশোধ:</span>
              <span className="text-[#D4AF37] text-base xs:text-lg md:text-xl">৳ {(totalPrice + 60).toLocaleString()}</span>
            </div>

            <Link
              href="/checkout"
              style={{ color: '#000000' }}
              className="relative z-10 block w-full bg-[#D4AF37] py-3 xs:py-4 rounded-xl hover:bg-[#F4D03F] transition-all duration-300 font-bold text-sm xs:text-base md:text-lg mt-4 xs:mt-5 text-center shadow-lg shadow-[#D4AF37]/20"
            >
              ✅ চেকআউট করুন
            </Link>

            <Link
              href="/shop"
              className="md:hidden flex items-center justify-center gap-2 text-[#888888] hover:text-[#D4AF37] mt-4 xs:mt-5 transition-colors text-xs xs:text-sm"
            >
              <FaArrowLeft size={12} />
              শপিং চালিয়ে যান
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}