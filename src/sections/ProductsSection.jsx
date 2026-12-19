"use client";

import ProductCard from "@/components/ProductCard";
import { useSearch, ALL, OFFER } from "@/context/SearchContext";
import { searchProducts } from "@/lib/productSearch";
import { useProducts, categoriesFrom, isOnSale } from "@/lib/useProducts";

// All products with category chips. The header search and category menu filter this list.
export default function ProductsSection() {
  const { products, loading } = useProducts();
  const { searchQuery, setSearchQuery, selectedCategory, setSelectedCategory } = useSearch();

  const categories = categoriesFrom(products);
  const chips = [
    { name: ALL, label: "সকল" },
    ...categories,
    ...(products.some(isOnSale) ? [{ name: OFFER, label: "অফার" }] : []),
  ];

  const inCategory =
    selectedCategory === ALL
      ? products
      : selectedCategory === OFFER
      ? products.filter(isOnSale)
      : products.filter((p) => p.category === selectedCategory);
  const filteredProducts = searchProducts(inCategory, searchQuery);
  const hasQuery = searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedCategory(ALL);
    setSearchQuery("");
  };

  return (
    <section id="products" className="bg-cream">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-8 sm:pt-14 flex flex-col gap-3 sm:gap-5">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
          <div>
            <h2 className="font-display text-xl sm:text-3xl font-bold text-forest">
              {hasQuery ? `"${searchQuery.trim()}" এর ফলাফল` : "সব পণ্য"}
            </h2>
            <p className="hidden sm:block text-muted mt-0.5">ওজন বেছে নিয়ে সরাসরি কার্টে যোগ করুন</p>
          </div>
          <div
            role="group"
            aria-label="ক্যাটাগরি"
            className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 lg:flex-wrap"
          >
            {chips.map((c) => {
              const on = selectedCategory === c.name;
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedCategory(c.name)}
                  aria-pressed={on}
                  className={`flex-none min-h-10 sm:min-h-11 px-4 rounded-full text-sm sm:text-base border transition ${
                    on
                      ? "bg-forest border-forest text-white font-semibold"
                      : "bg-white border-[#DDD5C4] text-ink hover:border-forest"
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {Array.from({ length: 4 }, (_, i) => (
              <ProductCard key={i} loading />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id || product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-14 bg-white border border-line rounded-2xl">
            <p className="text-lg text-ink mb-4">
              {hasQuery
                ? `"${searchQuery.trim()}" নামে কোনো পণ্য পাওয়া যায়নি`
                : "এই ক্যাটাগরিতে এখন কোনো পণ্য নেই"}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="bg-forest hover:bg-forest-2 text-white font-semibold min-h-11 px-6 rounded-xl transition"
            >
              সব পণ্য দেখুন
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
