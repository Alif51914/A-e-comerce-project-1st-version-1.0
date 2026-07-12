'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { FaBars, FaTimes, FaTruck } from 'react-icons/fa';

export default function Navbar() {
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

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

  return (
    <nav className="bg-[#0A0A0A] text-[#D4AF37] relative z-30 border-b border-[#333333]">
      <div className="container mx-auto px-3 xs:px-4">
        <div className="flex justify-end md:justify-center items-center py-3 xs:py-4">
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 lg:space-x-12">
            <Link href="/" className="relative pb-1 text-[#D4AF37] hover:text-[#F4D03F] transition-colors duration-300 text-xs lg:text-sm uppercase tracking-widest after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-300 hover:after:w-full">Home</Link>
            <Link href="/shop" className="relative pb-1 text-[#D4AF37] hover:text-[#F4D03F] transition-colors duration-300 text-xs lg:text-sm uppercase tracking-widest after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-300 hover:after:w-full">Shop</Link>
            <Link href="/blog" className="relative pb-1 text-[#D4AF37] hover:text-[#F4D03F] transition-colors duration-300 text-xs lg:text-sm uppercase tracking-widest after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-300 hover:after:w-full">Blog</Link>
            <Link href="/about" className="relative pb-1 text-[#D4AF37] hover:text-[#F4D03F] transition-colors duration-300 text-xs lg:text-sm uppercase tracking-widest after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-300 hover:after:w-full">About</Link>
            <Link href="/contactus" className="relative pb-1 text-[#D4AF37] hover:text-[#F4D03F] transition-colors duration-300 text-xs lg:text-sm uppercase tracking-widest after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-300 hover:after:w-full">Contact</Link>
            {/* ✅ Track Order Link Added */}
            <Link href="/track-order" className="relative pb-1 text-[#D4AF37] hover:text-[#F4D03F] transition-colors duration-300 text-xs lg:text-sm uppercase tracking-widest flex items-center gap-1.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-300 hover:after:w-full">
              <FaTruck size={13} />
              Track Order
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#D4AF37] hover:text-[#F4D03F] transition-colors"
          >
            {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-3 xs:pb-4 border-t border-[#333333] pt-3 xs:pt-4 animate-slide-down">
            <div className="flex flex-col space-y-2 xs:space-y-3">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="text-[#D4AF37] hover:text-[#F4D03F] transition-colors duration-300 text-sm py-1 uppercase tracking-wider">Home</Link>
              <Link href="/shop" onClick={() => setMobileMenuOpen(false)} className="text-[#D4AF37] hover:text-[#F4D03F] transition-colors duration-300 text-sm py-1 uppercase tracking-wider">Shop</Link>
              <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className="text-[#D4AF37] hover:text-[#F4D03F] transition-colors duration-300 text-sm py-1 uppercase tracking-wider">Blog</Link>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-[#D4AF37] hover:text-[#F4D03F] transition-colors duration-300 text-sm py-1 uppercase tracking-wider">About</Link>
              <Link href="/contactus" onClick={() => setMobileMenuOpen(false)} className="text-[#D4AF37] hover:text-[#F4D03F] transition-colors duration-300 text-sm py-1 uppercase tracking-wider">Contact</Link>
              {/* ✅ Track Order Link Added in Mobile */}
              <Link href="/track-order" onClick={() => setMobileMenuOpen(false)} className="text-[#D4AF37] hover:text-[#F4D03F] transition-colors duration-300 text-sm py-1 flex items-center gap-2 uppercase tracking-wider">
                <FaTruck size={14} />
                Track Order
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}