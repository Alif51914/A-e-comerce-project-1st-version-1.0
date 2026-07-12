"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newCategory, setNewCategory] = useState({ name: "", slug: "" });
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  const fetchCategories = useCallback(async () => {
    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch("/api/categories");
      const data = await res.json();
      setCategories(data.data || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchProducts = useCallback(async () => {
    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data.data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, [fetchCategories, fetchProducts]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newCategory.name.trim()) {
      alert("Please enter a category name");
      return;
    }
    // ✅ Cookie auto send হবে, Token দরকার নেই
    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: newCategory.name,
          slug: newCategory.slug || newCategory.name.toLowerCase().replace(/\s/g, "-"),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setNewCategory({ name: "", slug: "" });
        await fetchCategories();
        alert("Category added successfully!");
      } else {
        alert(data.error || "Failed to add category");
      }
    } catch (error) {
      console.error("Error adding category:", error);
      alert("Something went wrong");
    }
  };

  const handleEdit = async (id) => {
    // ✅ Cookie auto send হবে, Token দরকার নেই
    await fetch(`/api/categories/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: editName,
        slug: editName.toLowerCase().replace(/\s/g, "-"),
      }),
    });
    setEditingId(null);
    setEditName("");
    fetchCategories();
  };

  const deleteCategory = async (id) => {
    if (confirm("Are you sure?")) {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      await fetch(`/api/categories/${id}`, {
        method: "DELETE",
      });
      fetchCategories();
    }
  };

  const deleteProduct = async (id) => {
    if (confirm("Delete this product?")) {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });
      fetchProducts();
    }
  };

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory || p.category?._id === selectedCategory);

  const allCategories = [
    { name: "All Products", slug: "all", _id: "all" },
    ...categories,
  ];

  if (loading) return (
    <div className="flex justify-center items-center min-h-[400px]">
      <div className="text-center">
        <div className="inline-block w-10 h-10 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-3"></div>
        <p className="text-[#888888]">Loading categories...</p>
      </div>
    </div>
  );

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#D4AF37] mb-6">Categories & Products</h1>

      {/* Add New Category */}
      <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold text-[#C0C0C0] mb-4">Add New Category</h2>
        <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Category Name (e.g., Unisex, Arabian)"
            value={newCategory.name}
            onChange={(e) =>
              setNewCategory({
                name: e.target.value,
                slug: e.target.value.toLowerCase().replace(/\s/g, "-"),
              })
            }
            className="flex-1 p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
            required
          />
          <button
            type="submit"
            className="bg-[#D4AF37] text-[#0A0A0A] px-6 py-2.5 rounded-lg hover:bg-[#F4D03F] transition-all font-bold"
          >
            Add Category
          </button>
        </form>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {allCategories.map((cat) => (
          <div key={cat._id} className="relative inline-block">
            {editingId === cat._id ? (
              <div className="flex gap-1">
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="p-1.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none text-sm"
                />
                <button
                  onClick={() => handleEdit(cat._id)}
                  className="bg-green-600 text-white px-3 py-1 rounded-lg text-xs hover:bg-green-700 transition-all"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  className="bg-[#333333] text-[#C0C0C0] px-3 py-1 rounded-lg text-xs hover:bg-[#444444] transition-all"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => setSelectedCategory(cat._id === "all" ? "all" : cat._id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedCategory === cat._id
                      ? "bg-[#D4AF37] text-[#0A0A0A] shadow-lg shadow-[#D4AF37]/20"
                      : "bg-[#242424] text-[#888888] border border-[#333333] hover:border-[#D4AF37] hover:text-[#D4AF37]"
                  }`}
                >
                  {cat.name}
                </button>

                {cat._id !== "all" && (
                  <>
                    <button
                      onClick={() => {
                        setEditingId(cat._id);
                        setEditName(cat.name);
                      }}
                      className="absolute -top-2 -left-2 w-5 h-5 bg-yellow-600 text-white rounded-full text-xs flex items-center justify-center hover:bg-yellow-700 transition-all"
                    >
                      ✎
                    </button>
                    <button
                      onClick={() => deleteCategory(cat._id)}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-600 text-white rounded-full text-xs flex items-center justify-center hover:bg-red-700 transition-all"
                    >
                      ✕
                    </button>
                  </>
                )}
              </>
            )}
          </div>
        ))}
      </div>

      {/* Products Table */}
      <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl overflow-hidden">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 p-4 border-b border-[#333333]">
          <h2 className="text-lg font-semibold text-[#D4AF37]">Products</h2>
<Link
  href="/admin/products/add"
  style={{ color: '#000000' }}
  className="bg-[#D4AF37] px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-[#F4D03F] transition-all"
>
  + Add Product
</Link>
        </div>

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
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-10 text-[#888888]">
                    No products found.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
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
                    <td className="px-4 py-3 capitalize text-[#888888] text-sm">
                      {product.category?.name || product.category || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          product.stock > 0
                            ? "bg-green-900/30 text-green-400 border border-green-900"
                            : "bg-red-900/30 text-red-400 border border-red-900"
                        }`}
                      >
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