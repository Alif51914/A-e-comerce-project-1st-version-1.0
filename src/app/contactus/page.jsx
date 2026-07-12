'use client';
import { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] py-8 xs:py-12 md:py-16 flex items-center justify-center">
      <div className="container mx-auto px-3 xs:px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8 xs:mb-12 md:mb-16">
          <h1 className="text-2xl xs:text-3xl md:text-5xl font-bold text-[#D4AF37] mb-3 md:mb-4">Contact Us</h1>
          <div className="w-16 xs:w-20 md:w-24 h-1 bg-[#D4AF37] mx-auto mb-4 md:mb-6"></div>
          <p className="text-[#888888] text-sm xs:text-base md:text-lg max-w-2xl mx-auto px-2">
            আপনার যেকোনো প্রশ্ন বা মতামত জানাতে আমাদের সাথে যোগাযোগ করুন
          </p>
        </div>

        <div className="flex flex-col items-center">

          {/* Contact Information */}
          <div className="w-full max-w-2xl">
            <h2 className="text-xl xs:text-2xl font-bold text-[#D4AF37] mb-5 md:mb-8 text-center">Our Address</h2>

            <div className="space-y-4 xs:space-y-6">
              {/* Address */}
              <div className="flex items-start gap-3 xs:gap-4 bg-[#1A1A1A] border border-[#333333] hover:border-[#444444] rounded-xl p-4 xs:p-5 transition-all duration-300">
                <span className="w-10 h-10 xs:w-12 xs:h-12 bg-[#D4AF37] bg-opacity-10 border border-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt className="text-[#D4AF37] text-lg xs:text-xl" />
                </span>
                <div>
                  <h3 className="font-semibold text-[#C0C0C0] mb-1 text-sm xs:text-base">Address</h3>
                  <p className="text-[#888888] text-xs xs:text-sm">Malibag, Dhaka - 1217</p>
                  <p className="text-[#888888] text-xs xs:text-sm">Bangladesh</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3 xs:gap-4 bg-[#1A1A1A] border border-[#333333] hover:border-[#444444] rounded-xl p-4 xs:p-5 transition-all duration-300">
                <span className="w-10 h-10 xs:w-12 xs:h-12 bg-[#D4AF37] bg-opacity-10 border border-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                  <FaPhone className="text-[#D4AF37] text-lg xs:text-xl" />
                </span>
                <div>
                  <h3 className="font-semibold text-[#C0C0C0] mb-1 text-sm xs:text-base">Phone</h3>
                  <p className="text-[#888888] text-xs xs:text-sm">+88 01850222162</p>
                  {/* <p className="text-[#888888] text-xs xs:text-sm">+880 1234567890</p> */}
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3 xs:gap-4 bg-[#1A1A1A] border border-[#333333] hover:border-[#444444] rounded-xl p-4 xs:p-5 transition-all duration-300">
                <span className="w-10 h-10 xs:w-12 xs:h-12 bg-[#D4AF37] bg-opacity-10 border border-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                  <FaEnvelope className="text-[#D4AF37] text-lg xs:text-xl" />
                </span>
                <div>
                  <h3 className="font-semibold text-[#C0C0C0] mb-1 text-sm xs:text-base">Email</h3>
                  <p className="text-[#888888] text-xs xs:text-sm">arij72809@gmail.com</p>
                  {/* <p className="text-[#888888] text-xs xs:text-sm">support@arij.com</p> */}
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6 xs:mt-8 text-center">
              <h3 className="font-semibold text-[#D4AF37] mb-3 md:mb-4 text-sm xs:text-base">Social Links</h3>
              <div className="flex gap-2 xs:gap-3 justify-center">
                <a
                  href="https://www.facebook.com/share/14kxmEnmATR/"
                  className="w-9 h-9 xs:w-11 xs:h-11 bg-[#1A1A1A] border border-[#333333] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0A0A] rounded-full flex items-center justify-center transition-all duration-300 text-[#888888]"
                >
                  <FaFacebook size={16} />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 xs:w-11 xs:h-11 bg-[#1A1A1A] border border-[#333333] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0A0A] rounded-full flex items-center justify-center transition-all duration-300 text-[#888888]"
                >
                  <FaInstagram size={16} />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 xs:w-11 xs:h-11 bg-[#1A1A1A] border border-[#333333] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0A0A] rounded-full flex items-center justify-center transition-all duration-300 text-[#888888]"
                >
                  <FaTwitter size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}