"use client";

import { useState } from "react";
import Link from "next/link";
import { FaStar, FaStarHalfAlt, FaRegStar, FaWhatsapp } from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import { getDefaultVariant, getVariants, basePrice } from "@/lib/variants";
import { whatsappLink } from "@/lib/siteConfig";

const taka = (n) => `৳${Number(n).toLocaleString("en-BD")}`;

function Stars({ rating }) {
  return Array.from({ length: 5 }, (_, idx) => {
    const i = idx + 1;
    if (i <= Math.floor(rating)) return <FaStar key={i} />;
    if (i - rating < 1) return <FaStarHalfAlt key={i} />;
    return <FaRegStar key={i} />;
  });
}

export default function ProductCard({ product, loading }) {
  const { addToCart } = useCart();
  const [selectedLabel, setSelectedLabel] = useState(null);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-line overflow-hidden animate-pulse">
        <div className="w-full aspect-[4/3] bg-gray-200" />
        <div className="p-3 sm:p-4 space-y-2">
          <div className="h-4 bg-gray-200 rounded w-3/4" />
          <div className="h-3 bg-gray-200 rounded w-full" />
          <div className="h-3 bg-gray-200 rounded w-5/6" />
          <div className="h-8 bg-gray-300 rounded w-full mt-2" />
        </div>
      </div>
    );
  }

  const productId = product._id || product.id;
  const href = `/pages/productDetails/${productId}`;
  const isAvailable = product.status === "available";

  const variants = getVariants(product);
  const defaultVariant = getDefaultVariant(product);
  const selected =
    variants.find((v) => v.label === selectedLabel) || defaultVariant;

  // The crossed-out price only makes sense for the variant sold at the discount
  const showOldPrice =
    product.discountPrice &&
    product.mainPrice > product.discountPrice &&
    selected.price === basePrice(product);
  const discountPercent = showOldPrice
    ? Math.round(((product.mainPrice - product.discountPrice) / product.mainPrice) * 100)
    : 0;

  const tag =
    discountPercent > 0 ? `-${discountPercent}% ছাড়` : product.featured ? "জনপ্রিয়" : "";

  const waMessage = `আসসালামু আলাইকুম, আমি ${product.name} (${selected.label}) অর্ডার করতে চাই।`;

  return (
    <article className="bg-white rounded-2xl border border-line overflow-hidden h-full flex flex-col group hover:shadow-lg transition-shadow">
      <Link href={href} className="relative block bg-[#F6F1E6]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {tag && isAvailable && (
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-clay text-white text-[11px] sm:text-[13px] font-semibold px-2.5 sm:px-3 py-1 rounded-full">
            {tag}
          </span>
        )}
      </Link>

      <div className="p-3 sm:p-[18px] flex flex-col gap-2.5 sm:gap-3 flex-1">
        <div>
          <h3 className="font-bold text-forest text-sm sm:text-[19px] leading-snug mb-1">
            <Link href={href} className="hover:text-forest-2">
              {product.name}
            </Link>
          </h3>
          <p className="text-xs sm:text-sm text-muted leading-relaxed line-clamp-2">
            {product.description}
          </p>
          {product.rating > 0 && (
            <div className="flex items-center gap-0.5 text-yellow-500 text-xs mt-1.5">
              <Stars rating={product.rating} />
              <span className="text-muted ml-1">({product.reviews || 0})</span>
            </div>
          )}
        </div>

        {/* Weight chips */}
        {isAvailable && variants.length > 1 && (
          <div className="flex gap-1.5 sm:gap-2 flex-wrap" role="group" aria-label="ওজন বেছে নিন">
            {variants.map((v) => {
              const on = v.label === selected.label;
              return (
                <button
                  key={v.label}
                  type="button"
                  onClick={() => setSelectedLabel(v.label)}
                  aria-pressed={on}
                  className={`min-h-8 sm:min-h-9 px-2 sm:px-3 rounded-lg text-xs sm:text-sm transition ${
                    on
                      ? "border-2 border-forest bg-leaf text-forest font-semibold"
                      : "border border-[#DDD5C4] bg-white text-ink hover:border-forest"
                  }`}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-auto">
          {isAvailable ? (
            <>
              <div className="flex items-baseline gap-2 mb-2 sm:mb-0 sm:hidden">
                <span className="font-display text-lg font-bold text-forest">
                  {taka(selected.price)}
                </span>
                {showOldPrice && (
                  <span className="text-xs text-gray-400 line-through">
                    {taka(product.mainPrice)}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="hidden sm:flex items-baseline gap-2">
                  <span className="font-display text-2xl font-bold text-forest">
                    {taka(selected.price)}
                  </span>
                  {showOldPrice && (
                    <span className="text-sm text-gray-400 line-through">
                      {taka(product.mainPrice)}
                    </span>
                  )}
                </div>
                <div className="flex gap-2 flex-1 sm:flex-none">
                  <a
                    href={whatsappLink(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${product.name} WhatsApp এ অর্ডার`}
                    className="hidden sm:flex w-11 h-11 rounded-xl border border-wa text-wa items-center justify-center hover:bg-leaf transition"
                  >
                    <FaWhatsapp size={20} />
                  </a>
                  <button
                    type="button"
                    onClick={() => addToCart(product, selected.label, 1, selected.price)}
                    className="flex-1 sm:flex-none h-10 sm:h-11 px-3 sm:px-4 rounded-xl bg-forest hover:bg-forest-2 text-white font-semibold text-sm sm:text-[15px] transition"
                  >
                    কার্টে যোগ
                  </button>
                </div>
              </div>
            </>
          ) : (
            product.status === "upcoming" && (
              <span className="inline-block bg-wheat text-bark px-3 py-1 rounded-lg text-xs sm:text-sm font-medium">
                {product.comingSoon || "আসছে"}
              </span>
            )
          )}
        </div>
      </div>
    </article>
  );
}
