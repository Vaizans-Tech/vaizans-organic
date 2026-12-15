"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import Loader from "@/components/Loader";
import { useSearch } from "@/context/SearchContext";
import { normalize, searchProducts } from "@/lib/productSearch";

export default function ProductsSection() {
  const [selectedCategory, setSelectedCategory] = useState("সকল");
  const { searchQuery, setSearchQuery } = useSearch();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/products?status=available");
      const data = await response.json();

      if (data.success) {
        setProducts(data.products);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch("/api/categories?activeOnly=true");
      const data = await response.json();

      if (data.success) {
        setCategories(data.categories);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  // Get unique categories from products
  const productCategories = [
    "সকল",
    ...new Set(products.map((p) => p.category).filter(Boolean)),
  ];

  // ✅ Filter products by category and search text
  const query = normalize(searchQuery);
  const filteredProducts = searchProducts(
    selectedCategory === "সকল"
      ? products
      : products.filter((p) => p.category === selectedCategory),
    searchQuery
  );

  const resetFilters = () => {
    setSelectedCategory("সকল");
    setSearchQuery("");
  };

  return (
    <section id="products" className="py-12 md:py-16 bg-cream scroll-mt-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6 md:mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-forest mb-1.5">
              আমাদের প্রোডাক্ট
            </h2>
            <p className="text-muted">ওজন বেছে নিয়ে সরাসরি কার্টে যোগ করুন</p>
          </motion.div>

          {/* Category chips */}
          <div className="flex gap-2 flex-wrap" role="group" aria-label="ক্যাটাগরি">
            {productCategories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={isActive}
                  className={`min-h-10 md:min-h-11 px-4 md:px-[18px] rounded-full text-sm md:text-base border transition ${
                    isActive
                      ? "bg-forest border-forest text-white font-semibold"
                      : "bg-white border-[#DDD5C4] text-ink hover:border-forest"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader text="Loading products..." />
          </div>
        ) : (
          <>
            {/* ✅ Products Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product, index) => (
                  <motion.div
                    key={product._id || product.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
                  >
                    <ProductCard product={product} loading={loading} />
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full gap-4 flex flex-col items-center justify-center py-16 bg-white rounded-xl shadow-sm border border-gray-200">
                  {/* Icon */}
                  <svg
                    className="w-16 h-16 text-green-300 mb-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 8v4l3 3m6 0a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>

                  {/* Heading */}
                  <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2 text-center px-4">
                    {query
                      ? `😥 "${searchQuery.trim()}" নামে কোনো পণ্য পাওয়া যায়নি`
                      : "😥 দুঃখিত, খুব শীঘ্রই আসছে...😍"}
                  </h3>

                  {/* Optional Button */}
                  <button
                    onClick={resetFilters}
                    className="px-6 py-2 bg-forest text-white rounded-full font-medium hover:bg-forest-2 transition"
                  >
                    {query ? "সব পণ্য দেখুন" : "অন্যান্য ক্যাটাগরি দেখুন"}
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
