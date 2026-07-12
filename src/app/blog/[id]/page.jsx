'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { FaArrowLeft, FaCalendar, FaUser } from 'react-icons/fa';

export default function BlogDetailPage() {
  const params = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetch(`/api/blogs/${params.id}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setPost(data.data);
          }
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-10 h-10 xs:w-12 xs:h-12 md:w-14 md:h-14 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-3 xs:mb-4"></div>
          <p className="text-[#C0C0C0] text-sm xs:text-base md:text-lg">Loading blog...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center px-3">
          <h1 className="text-lg xs:text-xl md:text-2xl font-bold text-[#D4AF37] mb-3 xs:mb-4">পোস্ট পাওয়া যায়নি</h1>
          <Link href="/blog" className="text-[#D4AF37] hover:text-[#F4D03F] underline transition-colors text-xs xs:text-sm">
            ← ব্লগে ফিরে যান
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] py-8 xs:py-10 md:py-12">
      <div className="max-w-4xl mx-auto px-3 xs:px-4">
        {/* ব্যাক বাটন */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 xs:gap-2 text-[#888888] hover:text-[#D4AF37] mb-4 xs:mb-6 transition-colors duration-300 text-xs xs:text-sm"
        >
          <FaArrowLeft size={12} />
          ব্লগে ফিরে যান
        </Link>

        {/* পোস্ট কার্ড */}
        <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl overflow-hidden">
          {/* ইমেজ */}
          {post.image && (
            <div className="relative h-48 xs:h-64 sm:h-80 md:h-96 w-full overflow-hidden bg-[#0A0A0A]">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 768px"
            />
              {post.category && (
                <span className="absolute top-3 xs:top-5 md:top-6 left-3 xs:left-5 md:left-6 bg-[#0A0A0A] text-[#D4AF37] px-3 xs:px-4 py-1.5 xs:py-2 rounded-full text-[10px] xs:text-xs md:text-sm font-bold border border-[#D4AF37] z-10">
                  {post.category}
                </span>
              )}
            </div>
          )}

          {/* কন্টেন্ট */}
          <div className="p-4 xs:p-6 md:p-8">
            <div className="flex items-center gap-2 xs:gap-3 text-[10px] xs:text-xs md:text-sm text-[#888888] mb-3 xs:mb-4 pb-3 xs:pb-4 border-b border-[#333333]">
              <span className="flex items-center gap-1 xs:gap-1.5">
                <FaCalendar className="text-[#D4AF37]" size={11} />
                {new Date(post.createdAt).toLocaleDateString('bn-BD')}
              </span>
              <span className="text-[#333333]">•</span>
              <span className="flex items-center gap-1 xs:gap-1.5">
                <FaUser className="text-[#D4AF37]" size={11} />
                {post.author || "Admin"}
              </span>
            </div>

            <h1 className="text-xl xs:text-2xl md:text-4xl font-bold text-[#D4AF37] mb-4 xs:mb-6">
              {post.title}
            </h1>

            {post.content && (
              <div
                className="prose prose-sm xs:prose-base md:prose-lg max-w-none
                  prose-headings:text-[#D4AF37]
                  prose-p:text-[#C0C0C0]
                  prose-li:text-[#C0C0C0]
                  prose-strong:text-[#D4AF37]
                  prose-a:text-[#D4AF37]
                "
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            )}
          </div>
        </div>

        {/* ফিরে যান বাটন */}
        <div className="mt-6 xs:mt-8 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 xs:gap-2 bg-[#D4AF37] text-[#0A0A0A] font-bold px-4 xs:px-6 py-2.5 xs:py-3 rounded-xl hover:bg-[#F4D03F] transition-all duration-300 text-xs xs:text-sm"
          >
            <FaArrowLeft size={12} />
            সকল ব্লগ পোস্ট
          </Link>
        </div>
      </div>
    </div>
  );
}