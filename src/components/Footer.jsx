import Link from 'next/link';
import Image from 'next/image';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="relative bg-[#070605] text-[#C0C0C0] overflow-hidden">
      {/* Gold gradient top line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

      {/* Main Footer */}
      <div className="container mx-auto px-4 xs:px-6 lg:px-10 py-10 xs:py-14 md:py-18 relative">

        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-10 xs:gap-x-10 lg:gap-x-6 xl:gap-x-10">

          {/* লোগো সেকশন */}
          <div className="xs:col-span-2 lg:col-span-4 xl:col-span-3 text-center xs:text-left pr-0 lg:pr-6 lg:border-r lg:border-[#26210F] mb-2 lg:mb-0">
            <div className="flex items-center gap-3 mb-4 justify-center xs:justify-start">
              <div className="border-2 border-[#D4AF37] rounded-xl overflow-hidden flex-shrink-0" style={{ width: "45px", height: "45px", backgroundColor: "#000000" }}>
                <Image
                  src="/images/logo4.png"
                  alt="ARI-J Logo"
                  width={300}
                  height={300}
                  style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center" }}
                />
              </div>
              <span className="text-xl xs:text-2xl font-bold text-[#D4AF37] tracking-wide">ARI-J</span>
            </div>
            <p className="text-xs xs:text-sm text-[#888888] leading-relaxed mt-3 text-center xs:text-left max-w-xs mx-auto xs:mx-0">
              Premium attar &amp; perfume collection. Follow the Sunnah with authentic fragrances.
            </p>

            <div className="flex gap-2 xs:gap-3 mt-4 xs:mt-5 justify-center xs:justify-start">
              <a href="https://www.facebook.com/share/14kxmEnmATR/" className="w-9 h-9 bg-[#141210] border border-[#2A2418] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0A0A] rounded-full flex items-center justify-center transition-all duration-300 text-[#888888]">
                <FaFacebook size={14} />
              </a>
              <a href="#" className="w-9 h-9 bg-[#141210] border border-[#2A2418] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0A0A] rounded-full flex items-center justify-center transition-all duration-300 text-[#888888]">
                <FaInstagram size={14} />
              </a>
              <a href="#" className="w-9 h-9 bg-[#141210] border border-[#2A2418] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0A0A] rounded-full flex items-center justify-center transition-all duration-300 text-[#888888]">
                <FaYoutube size={14} />
              </a>
            </div>
          </div>

          {/* ✅ PAGE সেকশন - Space কমানো হয়েছে */}
          <div className="lg:col-span-2 xl:col-span-2 text-center xs:text-left lg:px-2">
            <div className="mb-4 xs:mb-6">
              <h3 className="text-[#D4AF37] font-bold text-base xs:text-lg relative inline-block">
                Page
                <span className="absolute -bottom-2 left-1/2 xs:left-0 -translate-x-1/2 xs:translate-x-0 w-6 xs:w-8 h-0.5 bg-gradient-to-r from-[#D4AF37] to-transparent"></span>
              </h3>
            </div>
            <ul className="space-y-2 xs:space-y-3">
              <li><Link href="/" className="text-[#888888] hover:text-[#D4AF37] transition-colors duration-300 text-xs xs:text-sm">Home</Link></li>
              <li><Link href="/shop" className="text-[#888888] hover:text-[#D4AF37] transition-colors duration-300 text-xs xs:text-sm">Shop</Link></li>
              <li><Link href="/blog" className="text-[#888888] hover:text-[#D4AF37] transition-colors duration-300 text-xs xs:text-sm">Blog</Link></li>
              <li><Link href="/about" className="text-[#888888] hover:text-[#D4AF37] transition-colors duration-300 text-xs xs:text-sm">About</Link></li>
              <li><Link href="/contactus" className="text-[#888888] hover:text-[#D4AF37] transition-colors duration-300 text-xs xs:text-sm">Contact</Link></li>
            </ul>
          </div>

          {/* ✅ ADDRESS সেকশন - Space কমানো হয়েছে */}
          <div className="lg:col-span-3 xl:col-span-3 text-center xs:text-left lg:px-2">
            <div className="mb-4 xs:mb-6">
              <h3 className="text-[#D4AF37] font-bold text-base xs:text-lg relative inline-block">
                Address
                <span className="absolute -bottom-2 left-1/2 xs:left-0 -translate-x-1/2 xs:translate-x-0 w-6 xs:w-8 h-0.5 bg-gradient-to-r from-[#D4AF37] to-transparent"></span>
              </h3>
            </div>
            <ul className="space-y-2 xs:space-y-3 text-xs xs:text-sm">
              <li className="text-[#888888] flex items-start gap-2.5 justify-center xs:justify-start">
                <FaMapMarkerAlt className="text-[#D4AF37] mt-0.5 flex-shrink-0" size={12} />
                <span>Malibag,  1217  -  Dhaka, Bangladesh</span>
              </li>
              {/* <li className="text-[#888888] flex items-start gap-2.5 justify-center xs:justify-start">
                <FaMapMarkerAlt className="text-[#D4AF37] mt-0.5 flex-shrink-0" size={12} />
                <span>Chittagong, Bangladesh</span>
              </li>
              <li className="text-[#888888] flex items-start gap-2.5 justify-center xs:justify-start">
                <FaMapMarkerAlt className="text-[#D4AF37] mt-0.5 flex-shrink-0" size={12} />
                <span>Sylhet, Bangladesh</span>
              </li> */}
            </ul>
          </div>

          {/* ✅ SUPPORT সেকশন - Space কমানো হয়েছে */}
          <div className="lg:col-span-3 xl:col-span-2 text-center xs:text-left lg:px-2 lg:border-l lg:border-[#26210F]">
            <div className="mb-4 xs:mb-6 lg:ml-6">
              <h3 className="text-[#D4AF37] font-bold text-base xs:text-lg relative inline-block">
                Support
                <span className="absolute -bottom-2 left-1/2 xs:left-0 -translate-x-1/2 xs:translate-x-0 w-6 xs:w-8 h-0.5 bg-gradient-to-r from-[#D4AF37] to-transparent"></span>
              </h3>
            </div>
            <ul className="space-y-2 xs:space-y-3 lg:ml-6">
              {/* <li><Link href="/about" className="text-[#888888] hover:text-[#D4AF37] transition-colors duration-300 text-xs xs:text-sm">About Us</Link></li>
              <li><Link href="/refund-policy" className="text-[#888888] hover:text-[#D4AF37] transition-colors duration-300 text-xs xs:text-sm">Refund & Return Policy</Link></li>
              <li><Link href="/privacy-policy" className="text-[#888888] hover:text-[#D4AF37] transition-colors duration-300 text-xs xs:text-sm">Privacy Policy</Link></li> */}
              <li><Link href="/contactus" className="text-[#888888] hover:text-[#D4AF37] transition-colors duration-300 text-xs xs:text-sm">Contact</Link></li>
            </ul>
          </div>

          {/* ✅ CONTACT সেকশন - Space কমানো হয়েছে */}
          <div className="xs:col-span-2 lg:col-span-12 xl:col-span-2 text-center xs:text-left lg:pt-6 xl:pt-0 lg:border-t lg:border-[#26210F] xl:border-t-0 xl:border-l xl:border-[#26210F] xl:pl-6">
            <div className="mb-4 xs:mb-6">
              <h3 className="text-[#D4AF37] font-bold text-base xs:text-lg relative inline-block">
                Contact
                <span className="absolute -bottom-2 left-1/2 xs:left-0 -translate-x-1/2 xs:translate-x-0 w-6 xs:w-8 h-0.5 bg-gradient-to-r from-[#D4AF37] to-transparent"></span>
              </h3>
            </div>
            <ul className="flex flex-col xs:flex-row lg:flex-row xl:flex-col gap-3 xs:gap-4 lg:gap-5 xl:gap-3 text-xs xs:text-sm flex-wrap justify-center xs:justify-start">
              <li>
                <a href="tel:+88012131545644" className="text-[#888888] hover:text-[#D4AF37] transition-colors duration-300 flex items-center gap-2.5 xs:gap-3 group justify-center xs:justify-start">
                  <span className="w-9 h-9 bg-[#141210] border border-[#2A2418] group-hover:border-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300">
                    <FaPhone className="text-[#D4AF37]" size={12} />
                  </span>
                  +8801850222162
                </a>
              </li>
              <li>
                <a href="mailto:info@Arij.com" className="text-[#888888] hover:text-[#D4AF37] transition-colors duration-300 flex items-center gap-2.5 xs:gap-3 group justify-center xs:justify-start">
                  <span className="w-9 h-9 bg-[#141210] border border-[#2A2418] group-hover:border-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300">
                    <FaEnvelope className="text-[#D4AF37]" size={12} />
                  </span>
                  arij72809@gmail.com
                </a>
              </li>
              <li className="text-[#888888] flex items-center gap-2.5 xs:gap-3 justify-center xs:justify-start">
                <span className="w-9 h-9 bg-[#141210] border border-[#2A2418] rounded-full flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt className="text-[#D4AF37]" size={12} />
                </span>
                Malibag,  1217 -  Dhaka, Bangladesh
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#26210F] relative"></div>

      {/* Bottom Bar */}
      <div className="py-4 xs:py-6 relative">
        <div className="container mx-auto px-4 xs:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 xs:gap-4">
            <p className="text-xs xs:text-sm text-[#666666] text-center">
              © 2026 <span className="text-[#D4AF37] font-semibold">ARI-J</span>. All rights reserved.
            </p>
            <div className="flex items-center gap-2 xs:gap-4 text-xs xs:text-sm text-[#666666]">
              {/* <Link href="/privacy-policy" className="hover:text-[#D4AF37] transition-colors duration-300">Privacy Policy</Link>
              <span className="text-[#2A2418]">|</span>
              <Link href="/refund-policy" className="hover:text-[#D4AF37] transition-colors duration-300">Refund Policy</Link>
              <span className="text-[#2A2418]">|</span> */}
              <Link href="/contactus" className="hover:text-[#D4AF37] transition-colors duration-300">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}