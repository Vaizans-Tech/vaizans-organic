"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useSearch } from "@/context/SearchContext";
import { searchProducts } from "@/lib/productSearch";

const MAX_SUGGESTIONS = 6;

const productHref = (product) => `/pages/productDetails/${product._id || product.id}`;

const scrollToProducts = () =>
  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });

export default function HomeSearch() {
  const router = useRouter();
  const { searchQuery, setSearchQuery } = useSearch();
  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1); // keyboard-highlighted suggestion
  const boxRef = useRef(null);

  // Load the same list the products section shows
  useEffect(() => {
    fetch("/api/products?status=available")
      .then((res) => res.json())
      .then((data) => data.success && setProducts(data.products))
      .catch((error) => console.error("Error loading search products:", error));
  }, []);

  // Close the dropdown when clicking anywhere else
  useEffect(() => {
    const onClick = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const hasQuery = searchQuery.trim().length > 0;
  const results = hasQuery ? searchProducts(products, searchQuery) : [];
  const suggestions = results.slice(0, MAX_SUGGESTIONS);
  const showDropdown = open && hasQuery;

  const showAllResults = () => {
    setOpen(false);
    scrollToProducts();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (!showDropdown || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (active >= 0 && suggestions[active]) {
      router.push(productHref(suggestions[active]));
    } else if (hasQuery) {
      showAllResults();
    }
  };

  return (
    <div className="bg-white pt-[72px] md:pt-[120px] pb-2 relative z-40">
      <form role="search" onSubmit={handleSubmit} className="container mx-auto px-4 md:px-6">
        <div ref={boxRef} className="relative w-full max-w-5xl mx-auto">
          <Search
            className="absolute left-5 top-[26px] md:top-[30px] -translate-y-1/2 text-green-700 pointer-events-none"
            size={22}
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setOpen(true);
              setActive(-1);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="পণ্য খুঁজুন…"
            aria-label="পণ্য খুঁজুন"
            aria-expanded={showDropdown}
            aria-controls="search-suggestions"
            autoComplete="off"
            className="w-full pl-14 pr-14 py-3 md:py-4 rounded-full border-2 border-green-300 bg-white text-green-900 text-base md:text-lg placeholder:text-gray-400 shadow-sm focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-200 [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActive(-1);
              }}
              aria-label="সার্চ মুছুন"
              className="absolute right-4 top-[26px] md:top-[30px] -translate-y-1/2 p-1.5 rounded-full text-gray-500 hover:bg-green-100 hover:text-green-800"
            >
              <X size={20} />
            </button>
          )}

          {/* Suggestions dropdown */}
          {showDropdown && (
            <div
              id="search-suggestions"
              className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-green-200 shadow-xl overflow-hidden"
            >
              {suggestions.length > 0 ? (
                <>
                  <ul role="listbox" className="max-h-[60vh] overflow-y-auto divide-y divide-green-50">
                    {suggestions.map((product, i) => {
                      const price = product.discountPrice || product.mainPrice;
                      return (
                        <li key={product._id || product.id} role="option" aria-selected={i === active}>
                          <Link
                            href={productHref(product)}
                            onClick={() => setOpen(false)}
                            onMouseEnter={() => setActive(i)}
                            className={`flex items-center gap-3 md:gap-4 px-4 py-3 transition ${
                              i === active ? "bg-green-50" : "hover:bg-green-50"
                            }`}
                          >
                            <img
                              src={product.image}
                              alt=""
                              className="w-12 h-12 md:w-14 md:h-14 rounded-lg object-cover flex-shrink-0 bg-green-50"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="font-semibold text-green-900 truncate">{product.name}</p>
                              <p className="text-xs md:text-sm text-gray-500 truncate">{product.category}</p>
                            </div>
                            {price ? (
                              <div className="text-right flex-shrink-0">
                                <p className="font-bold text-green-800">৳{price.toLocaleString("en-BD")}</p>
                                {product.discountPrice && (
                                  <p className="text-xs text-gray-400 line-through">
                                    ৳{product.mainPrice.toLocaleString("en-BD")}
                                  </p>
                                )}
                              </div>
                            ) : null}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  <button
                    type="button"
                    onClick={showAllResults}
                    className="w-full px-4 py-3 text-sm font-semibold text-green-800 bg-green-50 hover:bg-green-100 transition"
                  >
                    সব ফলাফল দেখুন ({results.length}) →
                  </button>
                </>
              ) : (
                <p className="px-4 py-5 text-center text-gray-600">
                  😥 &quot;{searchQuery.trim()}&quot; নামে কোনো পণ্য পাওয়া যায়নি
                </p>
              )}
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
