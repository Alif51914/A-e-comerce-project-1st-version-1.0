"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = useCallback(async () => {
    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data.data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch("/api/categories");
      const data = await res.json();
      setCategories(data.data || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [fetchProducts, fetchCategories]);

  const getCategoryName = (categoryId) => {
    if (!categoryId) return "—";
    const cat = categories.find(
      (c) => c._id === categoryId || c._id === categoryId?._id
    );
    return cat ? cat.name : "—";
  };

  const deleteProduct = async (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });
      fetchProducts();
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-[400px]">
      <div className="text-center">
        <div className="inline-block w-10 h-10 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-3"></div>
        <p className="text-[#888888]">Loading products...</p>
      </div>
    </div>
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold text-[#D4AF37]">Products</h1>
        <Link
          href="/admin/products/add"
          style={{ color: '#000000' }}
          className="bg-[#D4AF37] px-6 py-2.5 rounded-lg hover:bg-[#F4D03F] transition-all font-bold text-sm"
        >
          + Add Product
        </Link>
      </div>

      <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-[#242424]">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Image</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Price</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Category</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Stock</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#333333]">
              {products.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-10 text-[#888888]">
                    No products found.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product._id} className="hover:bg-[#242424] transition-colors">
                    <td className="px-4 py-3">
                      <img
                        src={product.images?.[0] || "/images/logo3.png"}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded-lg border border-[#333333]"
                      />
                    </td>
                    <td className="px-4 py-3 text-[#C0C0C0] text-sm">{product.name}</td>
                    <td className="px-4 py-3 text-[#D4AF37] text-sm font-semibold">৳{product.price}</td>
                    <td className="px-4 py-3">
                      <span className="capitalize text-[#888888] text-sm">
                        {getCategoryName(product.category)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        product.stock > 0
                          ? "bg-green-900/30 text-green-400 border border-green-900"
                          : "bg-red-900/30 text-red-400 border border-red-900"
                      }`}>
                        {product.stock > 0 ? `${product.stock} left` : "Out of stock"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/admin/products/edit/${product._id}`}
                          className="text-[#D4AF37] hover:text-[#F4D03F] transition-colors text-sm font-medium"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => deleteProduct(product._id)}
                          className="text-red-400 hover:text-red-300 transition-colors text-sm font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}