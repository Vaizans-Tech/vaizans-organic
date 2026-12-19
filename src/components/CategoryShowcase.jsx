"use client";

import { ChevronRight, Truck } from "lucide-react";
import { useProducts, categoriesFrom } from "@/lib/useProducts";
import { useSearch, ALL } from "@/context/SearchContext";
import { DELIVERY, taka } from "@/lib/delivery";

// Phones: free-delivery note and round category icons above the hero
export function MobileQuickBar() {
  const { products } = useProducts();
  const { showCategory, selectedCategory } = useSearch();
  const categories = categoriesFrom(products);

  return (
    <div className="sm:hidden bg-cream px-4 pt-3.5 flex flex-col gap-4">
      <div className="bg-forest text-white rounded-xl px-3 py-2.5 text-[13px] flex items-center gap-2">
        <Truck size={18} className="text-wheat flex-none" strokeWidth={1.8} />
        <span>
          <b className="text-wheat">{taka(DELIVERY.freeThreshold)}+</b> অর্ডারে ঢাকায় ফ্রি ডেলিভারি
        </span>
      </div>
      <nav aria-label="ক্যাটাগরি" className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-4">
        {[{ name: ALL, label: "সব পণ্য", image: products[products.length - 1]?.image }, ...categories].map((c) => {
          const on = selectedCategory === c.name;
          return (
            <button
              key={c.name}
              type="button"
              onClick={() => showCategory(c.name)}
              aria-pressed={on}
              className="flex-none w-[66px] flex flex-col items-center gap-1.5"
            >
              <span
                className={`w-[62px] h-[62px] rounded-full overflow-hidden bg-sand border-2 ${
                  on ? "border-forest" : "border-line"
                }`}
              >
                {c.image && <img src={c.image} alt="" className="w-full h-full object-cover" />}
              </span>
              <span className="text-xs font-semibold text-ink text-center leading-tight">
                {c.label.replace("খেজুরের ", "").replace("ফুলের ", "").replace("সরিষার ", "")}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

// Tablet and desktop: big category tiles
export default function CategoryTiles() {
  const { products } = useProducts();
  const { showCategory } = useSearch();
  const categories = categoriesFrom(products);
  if (categories.length === 0) return null;

  return (
    <section id="categories" className="hidden sm:block bg-cream">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-14 flex flex-col gap-5">
        <h2 className="font-display text-3xl font-bold text-forest">ক্যাটাগরি অনুযায়ী কিনুন</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => showCategory(c.name)}
              className="group relative block h-[190px] rounded-[20px] overflow-hidden bg-sand text-left"
            >
              {c.image && (
                <img
                  src={c.image}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <span className="absolute left-3 right-3 bottom-3 bg-white rounded-[14px] px-3.5 py-2.5 flex items-center justify-between gap-2">
                <span className="flex flex-col leading-tight">
                  <span className="font-bold text-forest text-[17px]">{c.label}</span>
                  <span className="text-[13px] text-muted">{c.count}টি পণ্য</span>
                </span>
                <span className="flex-none w-8 h-8 rounded-full bg-forest text-white flex items-center justify-center">
                  <ChevronRight size={16} strokeWidth={2.2} />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
