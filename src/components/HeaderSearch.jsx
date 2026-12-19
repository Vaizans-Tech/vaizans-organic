"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useSearch, ALL } from "@/context/SearchContext";
import { searchProducts } from "@/lib/productSearch";
import { useProducts } from "@/lib/useProducts";
import { taka } from "@/lib/delivery";

const MAX_SUGGESTIONS = 6;

const productHref = (product) => `/pages/productDetails/${product._id || product.id}`;

// Search box in the header, with live suggestions.
// "variant" only changes the look: a bordered box on desktop, a filled bar on mobile.
export default function HeaderSearch({ variant = "desktop" }) {
  const router = useRouter();
  const { searchQuery, setSearchQuery, setSelectedCategory, goToProducts } = useSearch();
  const { products } = useProducts();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1); // keyboard-highlighted suggestion
  const boxRef = useRef(null);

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
    setSelectedCategory(ALL);
    goToProducts();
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
      setOpen(false);
      router.push(productHref(suggestions[active]));
    } else if (hasQuery) {
      showAllResults();
    }
  };

  const desktop = variant === "desktop";
  const inputId = `search-${variant}`;

  return (
    <form role="search" onSubmit={handleSubmit} className="w-full">
      <div ref={boxRef} className="relative">
        <label htmlFor={inputId} className="sr-only">
          পণ্য খুঁজুন
        </label>
        <div
          className={
            desktop
              ? "flex items-stretch h-12 border-2 border-forest rounded-xl overflow-hidden bg-white"
              : "flex items-center h-[46px] gap-2 px-3.5 rounded-xl bg-[#F4EFE4]"
          }
        >
          {!desktop && <Search size={20} className="text-muted flex-none" aria-hidden="true" />}
          <input
            id={inputId}
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setOpen(true);
              setActive(-1);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder={desktop ? "গুড়, ঘি, মধু, সরিষার তেল খুঁজুন…" : "গুড়, ঘি, মধু খুঁজুন…"}
            aria-expanded={showDropdown}
            aria-controls={`${inputId}-list`}
            autoComplete="off"
            className={`flex-1 min-w-0 bg-transparent text-ink text-[15px] placeholder:text-[#77746A] focus:outline-none [&::-webkit-search-cancel-button]:hidden ${
              desktop ? "px-4" : ""
            }`}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActive(-1);
              }}
              aria-label="সার্চ মুছুন"
              className="flex-none w-10 flex items-center justify-center text-muted hover:text-forest"
            >
              <X size={18} />
            </button>
          )}
          {desktop && (
            <button
              type="submit"
              aria-label="খুঁজুন"
              className="flex-none w-14 bg-forest hover:bg-forest-2 text-white flex items-center justify-center transition"
            >
              <Search size={22} />
            </button>
          )}
        </div>

        {/* Suggestions dropdown */}
        {showDropdown && (
          <div
            id={`${inputId}-list`}
            className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-line shadow-xl overflow-hidden z-50"
          >
            {suggestions.length > 0 ? (
              <>
                <ul role="listbox" className="max-h-[60vh] overflow-y-auto divide-y divide-line">
                  {suggestions.map((product, i) => {
                    const price = product.discountPrice || product.mainPrice;
                    return (
                      <li key={product._id || product.id} role="option" aria-selected={i === active}>
                        <Link
                          href={productHref(product)}
                          onClick={() => setOpen(false)}
                          onMouseEnter={() => setActive(i)}
                          className={`flex items-center gap-3 px-4 py-3 transition ${
                            i === active ? "bg-leaf" : "hover:bg-leaf"
                          }`}
                        >
                          <img
                            src={product.image}
                            alt=""
                            className="w-12 h-12 rounded-lg object-cover flex-shrink-0 bg-cream"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-forest truncate">{product.name}</p>
                            <p className="text-xs text-muted truncate">{product.category}</p>
                          </div>
                          {price ? (
                            <p className="font-bold text-forest flex-shrink-0">{taka(price)}</p>
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <button
                  type="button"
                  onClick={showAllResults}
                  className="w-full px-4 py-3 text-sm font-semibold text-forest bg-cream hover:bg-leaf transition"
                >
                  সব ফলাফল দেখুন ({results.length}) →
                </button>
              </>
            ) : (
              <p className="px-4 py-5 text-center text-muted">
                &quot;{searchQuery.trim()}&quot; নামে কোনো পণ্য পাওয়া যায়নি
              </p>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
