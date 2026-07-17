// "use client";
// import { useState, useEffect, useCallback } from "react";
// import Link from "next/link";
// import { useSearchParams } from "next/navigation";
// import Image from "next/image";
// import { FaSearch, FaTimes, FaFilter, FaSort, FaTag } from "react-icons/fa";

// export default function ShopPage() {
//   const searchParams = useSearchParams();
//   const categoryFromUrl = searchParams.get("category");

//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [sortBy, setSortBy] = useState("default");
//   const [priceRange, setPriceRange] = useState({ min: "", max: "" });
//   const [showMobileFilter, setShowMobileFilter] = useState(false);
//   const [allCategories, setAllCategories] = useState([]);
//   const [categoryName, setCategoryName] = useState("");

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   const fetchCategories = async () => {
//     try {
//       const res = await fetch("/api/categories");
//       const data = await res.json();
//       if (data.success) {
//         setAllCategories(data.data);
//         if (categoryFromUrl) {
//           const cat = data.data.find(c => c._id === categoryFromUrl);
//           if (cat) {
//             setSelectedCategory(cat.name);
//             setCategoryName(cat.name);
//           }
//         }
//       }
//     } catch (error) {
//       console.error("Error fetching categories:", error);
//     }
//   };

//   const fetchProducts = useCallback(async () => {
//     try {
//       setLoading(true);
//       const url = categoryFromUrl
//         ? `/api/products?category=${categoryFromUrl}`
//         : "/api/products";

//       const res = await fetch(url);
//       const data = await res.json();
//       setProducts(data.data || []);
//     } catch (error) {
//       console.error("Error fetching products:", error);
//     } finally {
//       setLoading(false);
//     }
//   }, [categoryFromUrl]);

//   useEffect(() => {
//     fetchProducts();
//   }, [fetchProducts]);

//   const categories = ["all", ...new Set(products.map(p => p.category?.name).filter(Boolean))];

//   const hasDiscount = (product) => {
//     return product.discountType && product.discountValue > 0 && product.discountPrice;
//   };

//   const discountPercentage = (product) => {
//     if (product.discountType === "percentage") return product.discountValue;
//     if (product.discountType === "fixed") {
//       return Math.round(((product.price - product.discountPrice) / product.price) * 100);
//     }
//     return 0;
//   };

//   const getProductImage = (product) => {
//     if (!product) return null;
//     const possibleImageFields = ['image', 'images', 'img', 'photo', 'picture', 'thumbnail'];
//     for (const field of possibleImageFields) {
//       const value = product[field];
//       if (value && typeof value === 'string' && value.trim() !== '') {
//         return value;
//       }
//       if (Array.isArray(value) && value.length > 0 && value[0]) {
//         return value[0];
//       }
//     }
//     return null;
//   };

//   const isValidImage = (image) => {
//     if (!image) return false;
//     if (typeof image !== 'string') return false;
//     if (image.trim() === '') return false;
//     if (image === 'null' || image === 'undefined') return false;
//     return true;
//   };

//   const filteredProducts = products
//     .filter(p => selectedCategory === "all" || p.category?.name === selectedCategory)
//     .filter(p => p.name && p.name.toLowerCase().includes(searchQuery.toLowerCase()))
//     .filter(p => {
//       const displayPrice = hasDiscount(p) ? p.discountPrice : p.price;
//       if (priceRange.min && displayPrice < Number(priceRange.min)) return false;
//       if (priceRange.max && displayPrice > Number(priceRange.max)) return false;
//       return true;
//     })
//     .sort((a, b) => {
//       const priceA = hasDiscount(a) ? a.discountPrice : a.price;
//       const priceB = hasDiscount(b) ? b.discountPrice : b.price;
//       if (sortBy === "price-low") return priceA - priceB;
//       if (sortBy === "price-high") return priceB - priceA;
//       if (sortBy === "name-az") return (a.name || "").localeCompare(b.name || "");
//       if (sortBy === "name-za") return (b.name || "").localeCompare(a.name || "");
//       return 0;
//     });

//   const handleReset = () => {
//     setSearchQuery("");
//     setSelectedCategory("all");
//     setSortBy("default");
//     setPriceRange({ min: "", max: "" });
//     window.history.pushState({}, "", "/shop");
//     setCategoryName("");
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
//         <div className="text-center">
//           <div className="inline-block w-10 h-10 xs:w-12 xs:h-12 md:w-14 md:h-14 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-3 xs:mb-4"></div>
//           <p className="text-[#C0C0C0] text-sm xs:text-base md:text-lg">Loading products...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#0A0A0A]">
//       <div className="container mx-auto px-3 xs:px-4 py-6 xs:py-8 md:py-10">
//         <div className="text-center mb-8 xs:mb-10 md:mb-12">
//           <h1 className="text-2xl xs:text-3xl md:text-5xl font-bold text-[#D4AF37] mb-2 xs:mb-3">
//             {categoryName ? categoryName : "Our Products"}
//           </h1>
//           <div className="w-16 xs:w-20 md:w-24 h-1 bg-[#D4AF37] mx-auto mb-3 xs:mb-4"></div>
//           <p className="text-[#888888] text-sm xs:text-base md:text-lg">
//             {categoryName ? `Explore our ${categoryName} collection` : "Explore our exclusive collection"}
//           </p>
//         </div>

//         <div className="mb-6 xs:mb-8 max-w-2xl mx-auto">
//           <div className="relative">
//             <FaSearch className="absolute left-3 xs:left-4 top-1/2 -translate-y-1/2 text-[#888888] w-4 h-4 xs:w-5 xs:h-5" />
//             <input
//               type="text"
//               placeholder="Search products..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="w-full bg-[#1A1A1A] border border-[#333333] focus:border-[#D4AF37] rounded-xl pl-10 xs:pl-12 pr-10 xs:pr-12 py-2.5 xs:py-3 md:py-3.5 text-sm xs:text-base md:text-lg text-[#C0C0C0] placeholder-[#888888] outline-none transition-all duration-300 focus:shadow-[0_0_15px_rgba(212,175,55,0.1)]"
//             />
//             {searchQuery && (
//               <button
//                 onClick={() => setSearchQuery("")}
//                 className="absolute right-3 xs:right-4 top-1/2 -translate-y-1/2 text-[#888888] hover:text-[#D4AF37] transition-colors"
//               >
//                 <FaTimes size={16} />
//               </button>
//             )}
//           </div>
//         </div>

//         <button
//           onClick={() => setShowMobileFilter(!showMobileFilter)}
//           className="md:hidden w-full mb-4 xs:mb-6 bg-[#1A1A1A] border border-[#333333] text-[#D4AF37] px-3 xs:px-4 py-2.5 xs:py-3 rounded-xl flex items-center justify-center gap-2 hover:border-[#D4AF37] transition-all text-xs xs:text-sm"
//         >
//           <FaFilter size={14} />
//           {showMobileFilter ? "Hide Filters" : "Show Filters"}
//         </button>

//         <div className={`${showMobileFilter ? 'block' : 'hidden'} md:block mb-6 xs:mb-8`}>
//           <div className="bg-[#1A1A1A] border border-[#333333] rounded-2xl p-3 xs:p-4 md:p-6">
//             <div className="flex flex-col xs:flex-row flex-wrap gap-3 xs:gap-4 items-stretch xs:items-end">
//               <div className="flex-1 min-w-0 xs:min-w-[200px]">
//                 <label className="block text-[#888888] text-xs xs:text-sm mb-1.5 xs:mb-2 font-medium">
//                   <FaTag className="inline mr-1 xs:mr-2 text-[#D4AF37]" size={10} />
//                   Category
//                 </label>
//                 <div className="flex gap-1.5 xs:gap-2 flex-wrap">
//                   <button
//                     onClick={() => {
//                       setSelectedCategory("all");
//                       setCategoryName("");
//                       window.history.pushState({}, "", "/shop");
//                     }}
//                     className={`px-2.5 xs:px-3 md:px-4 py-1.5 xs:py-2 rounded-lg text-xs xs:text-sm font-medium transition-all duration-300 ${
//                       selectedCategory === "all"
//                         ? "bg-[#D4AF37] text-[#0A0A0A] shadow-lg shadow-[#D4AF37]/20"
//                         : "bg-[#242424] text-[#888888] hover:text-[#D4AF37] border border-[#333333] hover:border-[#D4AF37]"
//                     }`}
//                   >
//                     All Products
//                   </button>
//                   {categories.filter(c => c !== "all").map((cat) => (
//                     <button
//                       key={cat}
//                       onClick={() => {
//                         setSelectedCategory(cat);
//                         setCategoryName(cat);
//                         const catObj = allCategories.find(c => c.name === cat);
//                         if (catObj) {
//                           window.history.pushState({}, "", `/shop?category=${catObj._id}`);
//                         }
//                       }}
//                       className={`px-2.5 xs:px-3 md:px-4 py-1.5 xs:py-2 rounded-lg text-xs xs:text-sm font-medium transition-all duration-300 ${
//                         selectedCategory === cat
//                           ? "bg-[#D4AF37] text-[#0A0A0A] shadow-lg shadow-[#D4AF37]/20"
//                           : "bg-[#242424] text-[#888888] hover:text-[#D4AF37] border border-[#333333] hover:border-[#D4AF37]"
//                       }`}
//                     >
//                       {cat ? cat.charAt(0).toUpperCase() + cat.slice(1) : "Other"}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               <div className="flex flex-col xs:flex-row gap-3 xs:gap-4">
//                 <div className="min-w-[130px] xs:min-w-[150px]">
//                   <label className="block text-[#888888] text-xs xs:text-sm mb-1.5 xs:mb-2 font-medium">
//                     <FaSort className="inline mr-1 xs:mr-2 text-[#D4AF37]" size={10} />
//                     Sort By
//                   </label>
//                   <select
//                     value={sortBy}
//                     onChange={(e) => setSortBy(e.target.value)}
//                     className="w-full p-2 xs:p-2.5 bg-[#242424] border border-[#333333] focus:border-[#D4AF37] rounded-lg text-xs xs:text-sm text-[#C0C0C0] outline-none transition-all"
//                   >
//                     <option value="default">Default</option>
//                     <option value="price-low">Price: Low to High</option>
//                     <option value="price-high">Price: High to Low</option>
//                     <option value="name-az">Name: A-Z</option>
//                     <option value="name-za">Name: Z-A</option>
//                   </select>
//                 </div>

//                 <div className="min-w-[160px] xs:min-w-[200px]">
//                   <label className="block text-[#888888] text-xs xs:text-sm mb-1.5 xs:mb-2 font-medium">
//                     <FaFilter className="inline mr-1 xs:mr-2 text-[#D4AF37]" size={10} />
//                     Price Range
//                   </label>
//                   <div className="flex gap-1.5 xs:gap-2 items-center">
//                     <input
//                       type="number"
//                       placeholder="Min"
//                       value={priceRange.min}
//                       onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
//                       className="w-full p-2 xs:p-2.5 bg-[#242424] border border-[#333333] focus:border-[#D4AF37] rounded-lg text-xs xs:text-sm text-[#C0C0C0] placeholder-[#888888] outline-none transition-all"
//                     />
//                     <span className="text-[#888888]">—</span>
//                     <input
//                       type="number"
//                       placeholder="Max"
//                       value={priceRange.max}
//                       onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
//                       className="w-full p-2 xs:p-2.5 bg-[#242424] border border-[#333333] focus:border-[#D4AF37] rounded-lg text-xs xs:text-sm text-[#C0C0C0] placeholder-[#888888] outline-none transition-all"
//                     />
//                   </div>
//                 </div>

//                 <div className="flex items-end">
//                   <button
//                     onClick={handleReset}
//                     className="w-full px-3 xs:px-4 py-2 xs:py-2.5 bg-transparent border border-red-900 text-red-400 rounded-lg hover:bg-red-900 hover:bg-opacity-20 hover:border-red-700 transition-all duration-300 text-xs xs:text-sm font-medium whitespace-nowrap"
//                   >
//                     Reset Filters
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center justify-between mb-6 xs:mb-8">
//           <p className="text-[#888888] text-xs xs:text-sm">
//             <span className="text-[#D4AF37] font-bold text-sm xs:text-lg">{filteredProducts.length}</span> product{filteredProducts.length !== 1 ? "s" : ""} found
//           </p>
//           {filteredProducts.length === 0 && searchQuery && (
//             <p className="text-[#888888] text-xs xs:text-sm">
//               No results for &ldquo;<span className="text-[#D4AF37]">{searchQuery}</span>&rdquo;
//             </p>
//           )}
//         </div>

//         {filteredProducts.length === 0 ? (
//           <div className="text-center py-12 xs:py-16 md:py-20">
//             <div className="text-4xl xs:text-5xl md:text-6xl mb-3 xs:mb-4">🔍</div>
//             <p className="text-[#888888] text-base xs:text-lg md:text-xl mb-3 xs:mb-4">No products found.</p>
//             <button
//               onClick={handleReset}
//               className="px-4 xs:px-6 py-2.5 xs:py-3 bg-[#D4AF37] text-[#0A0A0A] font-bold rounded-lg hover:bg-[#F4D03F] transition-all text-xs xs:text-sm"
//             >
//               Clear All Filters
//             </button>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 xs:gap-4 md:gap-6">
//             {filteredProducts.map((product) => {
//               const imageUrl = getProductImage(product);
//               const hasValidImage = isValidImage(imageUrl);

//               return (
//                 <Link href={`/shop/products/${product._id}`} key={product._id} className="group">
//                   <div className="bg-[#1A1A1A] border border-[#333333] hover:border-[#D4AF37] rounded-xl p-3 xs:p-4 shadow-lg hover:shadow-[0_4px_20px_rgba(212,175,55,0.15)] transition-all duration-300 transform hover:-translate-y-1 relative">

//                     {hasDiscount(product) && (
//                       <div className="absolute top-2 xs:top-3 left-2 xs:left-3 z-10 bg-[#0A0A0A] text-[#D4AF37] text-[10px] xs:text-xs font-bold px-2 xs:px-3 py-1 xs:py-1.5 rounded-full border border-[#D4AF37]">
//                         -{discountPercentage(product)}%
//                       </div>
//                     )}

//                     <div className="relative w-full h-36 xs:h-44 md:h-48 mb-3 xs:mb-4 bg-[#0A0A0A] rounded-lg overflow-hidden">
//                       {hasValidImage ? (
//                         <Image
//                           src={imageUrl}
//                           alt={product.name || "Product"}
//                           fill
//                           sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
//                           className="object-contain p-3 xs:p-4 group-hover:scale-110 transition-transform duration-500"
//                         />
//                       ) : (
//                         <div className="w-full h-full flex items-center justify-center bg-[#1A1A1A]">
//                           <div className="text-center">
//                             <div className="text-4xl xs:text-5xl md:text-6xl mb-2">🖼️</div>
//                             <p className="text-[#666666] text-xs xs:text-sm">No Image</p>
//                           </div>
//                         </div>
//                       )}
//                     </div>

//                     <h3 className="font-bold text-[#D4AF37] group-hover:text-[#F4D03F] transition-colors duration-300 mb-1 text-sm xs:text-base">
//                       {product.name || "Unnamed Product"}
//                     </h3>

//                     {hasDiscount(product) ? (
//                       <div className="flex items-center gap-1 xs:gap-2 mt-1 xs:mt-2 mb-1 xs:mb-2">
//                         <span className="text-[#D4AF37] font-bold text-base xs:text-lg">
//                           ৳{product.discountPrice}
//                         </span>
//                         <span className="text-[#666666] line-through text-xs xs:text-sm">
//                           ৳{product.price}
//                         </span>
//                       </div>
//                     ) : (
//                       <p className="text-[#D4AF37] font-bold text-base xs:text-lg mt-1 xs:mt-2 mb-1 xs:mb-2">
//                         ৳{product.price}
//                       </p>
//                     )}

//                     {product.category?.name && (
//                       <p className="text-[10px] xs:text-xs text-[#888888] capitalize mb-2 xs:mb-3 bg-[#242424] inline-block px-2 xs:px-3 py-0.5 xs:py-1 rounded-full">
//                         {product.category.name}
//                       </p>
//                     )}

//                     <button className="w-full bg-[#D4AF37] text-[#0A0A0A] font-bold px-3 xs:px-4 py-2 xs:py-3 rounded-lg hover:bg-[#F4D03F] transition-all duration-300 transform hover:scale-[1.02] uppercase tracking-wider text-[10px] xs:text-sm">
//                       Add to Cart
//                     </button>
//                   </div>
//                 </Link>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import { Suspense } from "react";
import ShopClient from "./ShopClient";

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block w-10 h-10 xs:w-12 xs:h-12 md:w-14 md:h-14 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-3 xs:mb-4"></div>
            <p className="text-[#C0C0C0] text-sm xs:text-base md:text-lg">Loading products...</p>
          </div>
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}