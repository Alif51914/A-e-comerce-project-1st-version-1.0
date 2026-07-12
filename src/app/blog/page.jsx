'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaSearch, FaTimes, FaCalendar, FaUser, FaArrowRight } from 'react-icons/fa';

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("সব");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("/api/blogs")
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          const publishedBlogs = data.data?.filter(blog => blog.status === "published") || [];
          setPosts(publishedBlogs);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const categories = ["সব", ...new Set(posts.map(post => post.category).filter(Boolean))];

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === "সব" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-10 h-10 xs:w-12 xs:h-12 md:w-14 md:h-14 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-3 xs:mb-4"></div>
          <p className="text-[#C0C0C0] text-sm xs:text-base md:text-lg">Loading blogs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] py-8 xs:py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-3 xs:px-4">
        {/* হেডার */}
        <div className="text-center mb-10 xs:mb-12 md:mb-16">
          <h1 className="text-2xl xs:text-3xl md:text-5xl font-bold text-[#D4AF37] mb-3 xs:mb-4">
            📝 আমাদের ব্লগ
          </h1>
          <div className="w-16 xs:w-20 md:w-24 h-1 bg-[#D4AF37] mx-auto mb-4 xs:mb-6"></div>
          <p className="text-[#888888] text-sm xs:text-base md:text-lg">
            সুগন্ধির তথ্য ও টিপস
          </p>
        </div>

        {/* সার্চ এবং ফিল্টার */}
        <div className="flex flex-col md:flex-row justify-between gap-4 xs:gap-6 mb-8 xs:mb-10 md:mb-12">
          {/* Category Filters */}
          <div className="flex gap-1.5 xs:gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 xs:px-5 py-2 xs:py-2.5 rounded-full text-xs xs:text-sm font-medium transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-[#D4AF37] text-[#0A0A0A] shadow-lg shadow-[#D4AF37]/20'
                    : 'bg-[#1A1A1A] text-[#888888] border border-[#333333] hover:border-[#D4AF37] hover:text-[#D4AF37]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72 lg:w-80">
            <FaSearch className="absolute left-3 xs:left-4 top-1/2 -translate-y-1/2 text-[#888888] w-3.5 h-3.5 xs:w-4 xs:h-4" />
            <input
              type="text"
              placeholder="ব্লগ পোস্ট সার্চ করুন..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#1A1A1A] border border-[#333333] focus:border-[#D4AF37] rounded-xl pl-10 xs:pl-11 pr-10 xs:pr-11 py-2.5 xs:py-3 text-xs xs:text-sm text-[#C0C0C0] placeholder-[#888888] outline-none transition-all duration-300 focus:shadow-[0_0_15px_rgba(212,175,55,0.1)]"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3 xs:right-4 top-1/2 -translate-y-1/2 text-[#888888] hover:text-[#D4AF37] transition-colors"
              >
                <FaTimes size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Result Count */}
        {!loading && (
          <p className="text-[#888888] mb-6 xs:mb-8 text-xs xs:text-sm">
            <span className="text-[#D4AF37] font-bold text-sm xs:text-lg">{filteredPosts.length}</span> post{filteredPosts.length !== 1 ? "s" : ""} found
          </p>
        )}

        {/* ব্লগ পোস্ট লিস্ট */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-12 xs:py-16 md:py-20">
            <div className="text-4xl xs:text-5xl md:text-6xl mb-3 xs:mb-4">📝</div>
            <p className="text-[#888888] text-base xs:text-lg md:text-xl mb-4 xs:mb-6">কোনো পোস্ট পাওয়া যায়নি</p>
            <button
              onClick={() => {
                setSelectedCategory("সব");
                setSearchTerm("");
              }}
              className="px-4 xs:px-6 py-2.5 xs:py-3 bg-[#D4AF37] text-[#0A0A0A] font-bold rounded-lg hover:bg-[#F4D03F] transition-all text-xs xs:text-sm"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 xs:gap-6 md:gap-8">
            {filteredPosts.map((post) => (
              <Link
                key={post._id}
                href={`/blog/${post._id}`}
                className="bg-[#1A1A1A] border border-[#333333] hover:border-[#D4AF37] rounded-2xl overflow-hidden shadow-lg hover:shadow-[0_8px_30px_rgba(212,175,55,0.15)] transition-all duration-300 transform hover:-translate-y-2 group"
              >
                {/* ইমেজ */}
                <div className="relative h-44 xs:h-52 sm:h-56 w-full overflow-hidden bg-[#0A0A0A]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60"></div>
                  <span className="absolute top-3 xs:top-4 left-3 xs:left-4 bg-[#0A0A0A] text-[#D4AF37] px-3 xs:px-4 py-1 xs:py-1.5 rounded-full text-[10px] xs:text-xs font-bold border border-[#D4AF37] z-10">
                    {post.category || "ব্লগ"}
                  </span>
                </div>

                {/* কন্টেন্ট */}
                <div className="p-4 xs:p-5 md:p-6">
                  <div className="flex items-center gap-2 xs:gap-3 text-[10px] xs:text-xs text-[#888888] mb-2 xs:mb-3">
                    <span className="flex items-center gap-1 xs:gap-1.5">
                      <FaCalendar className="text-[#D4AF37]" size={10} />
                      {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                    <span className="text-[#333333]">•</span>
                    <span className="flex items-center gap-1 xs:gap-1.5">
                      <FaUser className="text-[#D4AF37]" size={10} />
                      {post.author || "Admin"}
                    </span>
                  </div>

                  <h2 className="text-base xs:text-lg md:text-xl font-bold text-[#D4AF37] mb-2 xs:mb-3 line-clamp-2 group-hover:text-[#F4D03F] transition-colors duration-300">
                    {post.title}
                  </h2>

                  <p className="text-[#888888] line-clamp-3 leading-relaxed text-xs xs:text-sm">
                    {post.excerpt}
                  </p>

                  <div className="mt-4 xs:mt-5 inline-flex items-center gap-1.5 xs:gap-2 text-[#D4AF37] font-semibold group-hover:gap-2.5 xs:group-hover:gap-3 transition-all duration-300 text-xs xs:text-sm">
                    পড়ুন
                    <FaArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}