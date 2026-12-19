"use client";

import Link from "next/link";
import { Heart, Plus, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { getDefaultVariant, getVariants } from "@/lib/variants";
import { isOnSale } from "@/lib/useProducts";
import { useWishlist } from "@/lib/useWishlist";
import { taka } from "@/lib/delivery";

export const productHref = (product) => `/pages/productDetails/${product._id || product.id}`;

// Adds the default weight straight away, or opens the weight picker
// when the product comes in several weights
export function useAddProduct() {
  const { addToCart, openPicker } = useCart();
  return (product) => {
    const variants = getVariants(product);
    if (variants.length > 1) {
      openPicker(product);
    } else {
      const v = getDefaultVariant(product);
      addToCart(product, v.label, 1, v.price);
    }
  };
}

export default function ProductCard({ product, loading }) {
  const addProduct = useAddProduct();
  const wishlist = useWishlist();

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-line overflow-hidden animate-pulse">
        <div className="w-full aspect-square bg-[#F1EBDD]" />
        <div className="p-3 sm:p-4 space-y-2">
          <div className="h-3 bg-[#F1EBDD] rounded w-1/3" />
          <div className="h-4 bg-[#F1EBDD] rounded w-3/4" />
          <div className="h-6 bg-[#F1EBDD] rounded w-1/2" />
          <div className="h-10 bg-[#F1EBDD] rounded w-full hidden sm:block" />
        </div>
      </div>
    );
  }

  const productId = product._id || product.id;
  const href = productHref(product);
  const isAvailable = product.status === "available";
  const variant = getDefaultVariant(product);
  const sale = isOnSale(product);
  const discountPercent = sale
    ? Math.round(((product.mainPrice - product.discountPrice) / product.mainPrice) * 100)
    : 0;
  const badge = sale ? `-${discountPercent}% ছাড়` : product.featured ? "বেস্ট সেলার" : "";
  const saved = wishlist.has(productId);

  return (
    <article className="bg-white rounded-2xl border border-line overflow-hidden h-full flex flex-col group hover:shadow-lg transition-shadow">
      <div className="relative aspect-square bg-[#F6F1E6]">
        <Link href={href} className="block w-full h-full" tabIndex={-1} aria-hidden="true">
          <img
            src={product.image}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        {badge && isAvailable && (
          <span
            className={`absolute top-2 left-2 sm:top-3 sm:left-3 text-white text-[11px] sm:text-xs font-bold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full ${
              sale ? "bg-clay" : "bg-forest-2"
            }`}
          >
            {badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => wishlist.toggle(productId)}
          aria-pressed={saved}
          aria-label={saved ? "উইশলিস্ট থেকে সরান" : "উইশলিস্টে রাখুন"}
          className="absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 flex items-center justify-center text-forest hover:text-red-700 transition"
        >
          <Heart size={19} strokeWidth={1.8} className={saved ? "fill-red-700 text-red-700" : ""} />
        </button>
      </div>

      <div className="p-2.5 sm:p-4 flex flex-col gap-1 sm:gap-1.5 flex-1">
        {product.rating > 0 && (
          <div className="flex items-center gap-1 text-xs sm:text-[13px] text-muted">
            <Star size={14} className="fill-[#D99A0B] text-[#D99A0B]" aria-hidden="true" />
            <span className="font-semibold text-ink">{Number(product.rating).toFixed(1)}</span>
            <span>
              ({product.reviews || 0}
              <span className="hidden sm:inline"> রিভিউ</span>)
            </span>
          </div>
        )}
        <h3 className="font-semibold text-forest text-sm sm:text-[17px] leading-snug">
          <Link href={href} className="hover:text-forest-2">
            {product.name}
          </Link>
        </h3>

        <div className="mt-auto pt-1">
          {isAvailable ? (
            <div className="flex items-end justify-between gap-2 sm:block">
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline leading-tight sm:gap-x-2">
                <span className="font-display text-[17px] sm:text-[22px] font-bold text-forest">
                  {taka(variant.price)}
                </span>
                {sale && (
                  <span className="hidden sm:inline text-sm text-[#77746A] line-through">
                    {taka(product.mainPrice)}
                  </span>
                )}
                <span className="text-[11px] sm:text-[13px] text-muted">/ {variant.label}</span>
              </div>
              {/* Mobile: small + button. Desktop: full-width button */}
              <button
                type="button"
                onClick={() => addProduct(product)}
                aria-label={`${product.name} কার্টে যোগ করুন`}
                className="sm:hidden flex-none w-10 h-10 rounded-xl bg-forest text-white flex items-center justify-center active:scale-95 transition"
              >
                <Plus size={20} strokeWidth={2.4} />
              </button>
              <button
                type="button"
                onClick={() => addProduct(product)}
                className="hidden sm:flex mt-2.5 w-full h-11 rounded-xl bg-forest hover:bg-forest-2 text-white font-semibold text-[15px] items-center justify-center gap-1.5 transition"
              >
                <Plus size={18} strokeWidth={2.2} />
                কার্টে যোগ করুন
              </button>
            </div>
          ) : (
            product.status === "upcoming" && (
              <span className="inline-block bg-wheat text-bark px-3 py-1 rounded-lg text-xs sm:text-sm font-medium">
                {product.comingSoon || "শীঘ্রই আসছে"}
              </span>
            )
          )}
        </div>
      </div>
    </article>
  );
}
