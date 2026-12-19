"use client";

import { ChevronRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/lib/useProducts";
import { useSearch, ALL } from "@/context/SearchContext";

function SectionHead({ title, text, onAll }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
      <div>
        <h2 className="font-display text-xl sm:text-3xl font-bold text-forest">{title}</h2>
        {text && <p className="hidden sm:block text-muted mt-0.5">{text}</p>}
      </div>
      {onAll && (
        <button
          type="button"
          onClick={onAll}
          className="min-h-11 flex items-center gap-1 text-[13px] sm:text-base font-semibold text-forest hover:text-forest-2"
        >
          সব দেখুন <ChevronRight size={18} />
        </button>
      )}
    </div>
  );
}

// Featured products, most reviewed first. 6 on phones, 4 on desktop.
export function BestSellers() {
  const { products, loading } = useProducts();
  const { showCategory } = useSearch();
  const list = [...products]
    .filter((p) => p.featured)
    .sort((a, b) => (b.reviews || 0) - (a.reviews || 0))
    .slice(0, 6);

  if (!loading && list.length === 0) return null;

  return (
    <section className="bg-cream">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-5 sm:pt-14 flex flex-col gap-3 sm:gap-5">
        <SectionHead title="বেস্ট সেলার" text="সবচেয়ে জনপ্রিয় পণ্য" onAll={() => showCategory(ALL)} />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:[&>*:nth-child(n+5)]:hidden">
          {loading
            ? Array.from({ length: 4 }, (_, i) => <ProductCard key={i} loading />)
            : list.map((p) => <ProductCard key={p._id || p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}

// Winter promo panel + gur products (tablet and desktop)
export function WinterSpecial() {
  const { products } = useProducts();
  const { showCategory } = useSearch();
  const gur = products.filter((p) => p.category === "গুড়").slice(0, 3);
  if (gur.length === 0) return null;

  return (
    <section className="hidden sm:block bg-cream">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-14 grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-forest text-white rounded-2xl p-7 flex flex-col gap-3 min-h-[360px]">
          <span className="self-start bg-wheat text-bark text-xs font-bold px-2.5 py-1 rounded-full">
            সীমিত সময়
          </span>
          <h2 className="font-display text-3xl leading-tight font-bold">শীতের স্পেশাল খেজুরের গুড়</h2>
          <p className="text-leaf text-[15px]">
            পাটালি, ঝোলা আর দানাদার, তিন রকম গুড়ই এখন স্টকে আছে। মৌসুম শেষ হওয়ার আগেই অর্ডার করুন।
          </p>
          <button
            type="button"
            onClick={() => showCategory("গুড়")}
            className="mt-auto self-start bg-white text-forest font-semibold min-h-[46px] px-5 rounded-xl inline-flex items-center gap-1.5 hover:bg-leaf transition"
          >
            সব গুড় দেখুন <ChevronRight size={18} />
          </button>
        </div>
        {gur.map((p) => (
          <ProductCard key={p._id || p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
