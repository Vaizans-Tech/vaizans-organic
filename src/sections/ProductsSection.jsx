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
    <section id="products" className="py-12 bg-green-50 ">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-green-900 mb-10"
        >
          আমাদের পণ্য সমূহ
        </motion.h2>

        {/* ✅ Category Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-1 md:gap-2 lg:gap-4 mb-12">
          {/* All Button */}
          <button
            onClick={() => {
              setSelectedCategory("সকল");
              //   setSelectedSub("");
            }}
            className={`flex items-center px-5 py-2 rounded-full lg:text-sm text-xs font-semibold border shadow-sm transition ${
              selectedCategory === "সকল"
                ? "bg-green-800 text-white"
                : "bg-white text-green-800 border-green-300 hover:bg-green-100"
            }`}
          >
            সবগুলো পণ্য
          </button>

          {/* Category Buttons */}
          {productCategories
            .filter((cat) => cat !== "সকল")
            .map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <div key={cat} className="relative">
                  <button
                    onClick={() => {
                      setSelectedCategory(cat);
                    }}
                    className={`flex items-center md:px-6 px-2 lg:text-sm text-xs cursor-pointer md:py-3 py-1 rounded-full font-semibold border shadow-sm transition ${
                      isActive
                        ? "bg-green-800 text-white"
                        : "bg-white text-green-800 border-green-300 hover:bg-green-100"
                    }`}
                  >
                    <span>{cat}</span>
                  </button>
                </div>
              );
            })}
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader text="Loading products..." />
          </div>
        ) : (
          <>
            {/* ✅ Products Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:gap-8 lg:gap-6 md:gap-4 gap-3">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product, index) => (
                  <motion.div
                    key={product._id || product.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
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
                    className="px-6 py-2 bg-green-800 text-white rounded-full font-medium hover:bg-green-700 transition"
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
