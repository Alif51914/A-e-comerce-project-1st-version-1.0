"use client";
import { useState, useEffect } from "react";
import Banner from "@/components/Banner";
import ProductList from "@/components/ProductList";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategoriesWithProducts();
  }, []);

  const fetchCategoriesWithProducts = async () => {
    try {
      const catRes = await fetch("/api/categories");
      const catData = await catRes.json();

      if (catData.success) {
        const categoriesWithProducts = await Promise.all(
          catData.data.map(async (category) => {
            const prodRes = await fetch(`/api/products?category=${category._id}&limit=4`);
            const prodData = await prodRes.json();
            return {
              ...category,
              products: prodData.success ? prodData.data : []
            };
          })
        );
        setCategories(categoriesWithProducts);
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-[#0A0A0A]">
        <Banner />
        <div className="text-center py-12 xs:py-16 md:py-20">
          <div className="inline-block w-10 h-10 xs:w-12 xs:h-12 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin"></div>
          <p className="text-[#C0C0C0] mt-3 xs:mt-4 text-sm xs:text-base md:text-lg">Loading products...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#0A0A0A]">
      <Banner />

      <section className="py-8 xs:py-12 md:py-16 px-3 xs:px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-2xl xs:text-3xl md:text-5xl font-bold text-[#D4AF37] mb-3 xs:mb-4">
            Welcome to Homepage
          </h1>
          <div className="w-16 xs:w-20 md:w-24 h-1 bg-[#D4AF37] mx-auto mb-4 xs:mb-6"></div>
          <p className="text-[#C0C0C0] text-sm xs:text-base md:text-lg max-w-2xl mx-auto">
            Discover our premium collection of authentic perfumes and attars
          </p>
        </div>
      </section>

      <section className="py-8 xs:py-10 md:py-12 px-3 xs:px-4">
        <div className="max-w-7xl mx-auto">
          {categories.map((category) => (
            <div key={category._id} className="mb-16">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl xs:text-2xl md:text-3xl font-bold text-[#D4AF37]">
                  {category.name}
                </h2>
                <Link
                  href={`/shop?category=${category._id}`}
                  className="text-[#D4AF37] hover:text-[#C5A832] transition-colors font-medium text-sm flex items-center gap-1"
                >
                  See All Products
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              {category.products.length > 0 ? (
                <div className="bg-[#1A1A1A] border border-[#333333] rounded-2xl p-3 xs:p-4 md:p-8">
                  <ProductList products={category.products} />
                </div>
              ) : (
                <p className="text-[#888888] text-sm">No products in this category yet.</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="py-10 xs:py-12 md:py-16 px-3 xs:px-4 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 xs:gap-8">
            <div className="text-center p-4 xs:p-6 rounded-xl border border-[#333333] hover:border-[#D4AF37] transition-all duration-300">
              <div className="w-12 h-12 xs:w-16 xs:h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-3 xs:mb-4">
                <svg className="w-6 h-6 xs:w-8 xs:h-8 text-[#0A0A0A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-[#D4AF37] font-bold text-base xs:text-xl mb-1 xs:mb-2">Authentic Products</h3>
              <p className="text-[#888888] text-xs xs:text-sm">100% genuine perfumes and attars sourced directly</p>
            </div>

            <div className="text-center p-4 xs:p-6 rounded-xl border border-[#333333] hover:border-[#D4AF37] transition-all duration-300">
              <div className="w-12 h-12 xs:w-16 xs:h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-3 xs:mb-4">
                <svg className="w-6 h-6 xs:w-8 xs:h-8 text-[#0A0A0A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-[#D4AF37] font-bold text-base xs:text-xl mb-1 xs:mb-2">Fast Delivery</h3>
              <p className="text-[#888888] text-xs xs:text-sm">Quick and secure delivery across Bangladesh</p>
            </div>

            <div className="text-center p-4 xs:p-6 rounded-xl border border-[#333333] hover:border-[#D4AF37] transition-all duration-300">
              <div className="w-12 h-12 xs:w-16 xs:h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-3 xs:mb-4">
                <svg className="w-6 h-6 xs:w-8 xs:h-8 text-[#0A0A0A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-[#D4AF37] font-bold text-base xs:text-xl mb-1 xs:mb-2">Secure Shopping</h3>
              <p className="text-[#888888] text-xs xs:text-sm">Your privacy and security is our top priority</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 xs:py-12 md:py-16 px-3 xs:px-4">
        <div className="max-w-4xl mx-auto text-center bg-[#1A1A1A] border border-[#D4AF37] rounded-2xl p-6 xs:p-8 md:p-10">
          <h2 className="text-xl xs:text-2xl md:text-4xl font-bold text-[#D4AF37] mb-3 xs:mb-4">
            Ready to Experience Luxury?
          </h2>
          <p className="text-[#C0C0C0] text-sm xs:text-base md:text-lg mb-6 xs:mb-8">
            Browse our collection and find your signature scent today
          </p>
          <Link
            href="/shop"
            prefetch={true}
            className="inline-block bg-[#D4AF37] font-bold px-6 xs:px-8 py-2.5 xs:py-3 rounded-lg transition-all duration-300 text-sm xs:text-base"
            style={{ color: "black" }}
          >
            Explore Shop
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}