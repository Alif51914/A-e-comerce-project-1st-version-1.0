"use client";
import { FaFacebookF, FaInstagram, FaYoutube, FaPhone } from "react-icons/fa";
import dynamic from 'next/dynamic';

// TikTok আইকনটি Dynamic Import করুন
const FaTiktok = dynamic(() => import('react-icons/fa').then(mod => mod.FaTiktok), {
  ssr: false,
});

export default function TopBar() {
  return (
    <div className="bg-[#0A0A0A] text-[#C0C0C0] text-[10px] xs:text-xs md:text-sm px-2 xs:px-4 py-2 xs:py-2.5 flex justify-between items-center w-full border-b border-[#333333]">
      {/* Left - Phone */}
      <span className="flex items-center gap-1 xs:gap-2 truncate">
        <FaPhone className="text-[#D4AF37] text-[8px] xs:text-[10px]" />
        <span className="text-[#888888] hidden xs:inline">Call:</span>
        <a
          href="tel:+88012131545644"
          className="text-[#C0C0C0] hover:text-[#D4AF37] transition-colors duration-300"
        >
          +88 018502221624
        </a>
      </span>

      {/* Right - Social Icons */}
      <div className="flex gap-2 xs:gap-3 md:gap-4 items-center">
        <a
          href="https://www.facebook.com/share/14kxmEnmATR/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#888888] hover:text-[#D4AF37] transition-all duration-300 hover:scale-110 transform"
          aria-label="Facebook"
        >
          <FaFacebookF size={12} />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#888888] hover:text-[#D4AF37] transition-all duration-300 hover:scale-110 transform"
          aria-label="Instagram"
        >
          <FaInstagram size={12} />
        </a>
        <a
          href="https://youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#888888] hover:text-[#D4AF37] transition-all duration-300 hover:scale-110 transform"
          aria-label="Youtube"
        >
          <FaYoutube size={12} />
        </a>
        <a
          href="https://tiktok.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#888888] hover:text-[#D4AF37] transition-all duration-300 hover:scale-110 transform"
          aria-label="TikTok"
        >
          <FaTiktok size={12} />
        </a>
      </div>
    </div>
  );
}