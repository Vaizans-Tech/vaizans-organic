"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/lib/siteConfig";
import { getDefaultVariant, getVariants } from "@/lib/variants";
import { useProducts } from "@/lib/useProducts";
import { useSearch } from "@/context/SearchContext";
import { taka } from "@/lib/delivery";
import { productHref } from "@/lib/productUrl";

// Main offer (patali gur) and the two side banners. Products, prices and links
// come from the database. If a product is removed or stops selling, the banner
// falls back to another product in the same category (or hides) instead of
// linking to a missing page. The images below show while products load.
const MAIN_SLUG = "khejur-patali-gur";
const MAIN_FALLBACK = { image: "/productsImages/gur-patali.webp", name: "খেজুরের পাটালি গুড়" };
const GHEE_FALLBACK_IMAGE = "/productsImages/ghee.webp";
const HONEY_IMAGE = "/productsImages/kalojira.webp";

const lowestPrice = (list) => {
  const prices = list.flatMap((p) => getVariants(p).map((v) => v.price)).filter(Boolean);
  return prices.length ? Math.min(...prices) : null;
};

// Featured products of a category first
const inCategory = (products, category) =>
  products
    .filter((p) => p.category === category)
    .sort((a, b) => Number(b.featured) - Number(a.featured));

export default function Hero() {
  const { products, loading } = useProducts();
  const { showCategory } = useSearch();

  const gur = inCategory(products, "গুড়");
  const main =
    products.find((p) => p.slug === MAIN_SLUG) ||
    gur[0] ||
    products.find((p) => p.featured) ||
    products[0];
  const mainVariant = main && getDefaultVariant(main);
  const mainHref = main ? productHref(main) : "/#products";
  const mainImage = main?.image || MAIN_FALLBACK.image;
  const mainName = main?.name || MAIN_FALLBACK.name;
  const isGur = !main || main.category === "গুড়";

  const ghee = inCategory(products, "ঘি")[0];
  const gheeFrom = ghee && lowestPrice([ghee]);
  const showGhee = loading || Boolean(ghee);
  const honeys = inCategory(products, "মধু");
  const honeyFrom = lowestPrice(honeys);
  const showHoney = loading || honeys.length > 0;

  return (
    <section id="home" className="bg-cream">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-4 md:pt-7 grid lg:grid-cols-3 gap-4 md:gap-5">
        {/* Main banner */}
        <div className="lg:col-span-2 bg-sand rounded-[18px] md:rounded-3xl p-4 sm:p-8 lg:p-10 flex items-center gap-3 sm:gap-6">
          <div className="flex-1 flex flex-col gap-1.5 sm:gap-4 min-w-0">
            <span className="self-start bg-white text-clay-dark font-semibold text-[11px] sm:text-[13px] px-2.5 sm:px-3.5 py-0.5 sm:py-1.5 rounded-full">
              <span className="sm:hidden">শীতের মৌসুম</span>
              <span className="hidden sm:inline">চুয়াডাঙ্গা থেকে সরাসরি · শীতের মৌসুম</span>
            </span>
            <h1 className="font-display text-[21px] sm:text-4xl lg:text-5xl leading-[1.2] sm:leading-[1.15] font-bold text-forest">
              {isGur ? (
                <>
                  গাছির হাতে তৈরি <span className="text-clay">খাঁটি খেজুরের গুড়</span>
                </>
              ) : (
                mainName
              )}
            </h1>
            <p className="hidden sm:block text-base text-[#4A4840] max-w-[440px]">
              ভোরের তাজা রস, মাটির চুলায় জ্বাল। কোনো চিনি বা কেমিক্যাল ছাড়া, সরাসরি গাছিদের কাছ থেকে আপনার ঘরে।
            </p>
            {mainVariant && (
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[15px] sm:text-[34px] font-bold text-forest">
                  {taka(mainVariant.price)}
                </span>
                <span className="text-[13px] sm:text-base text-muted">/ {mainVariant.label}
                  {main.slug === MAIN_SLUG ? " পাটালি" : ""}
                </span>
              </div>
            )}
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <Link
                href={mainHref}
                className="bg-forest hover:bg-forest-2 text-white font-semibold text-[13px] sm:text-base min-h-9 sm:min-h-[50px] px-3.5 sm:px-7 rounded-[10px] sm:rounded-xl inline-flex items-center transition"
              >
                এখনই কিনুন
              </Link>
              <a
                href={whatsappLink("আসসালামু আলাইকুম, আমি খেজুরের গুড় অর্ডার করতে চাই।")}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex bg-white border-2 border-wa text-wa font-semibold text-base min-h-[50px] px-5 rounded-xl items-center gap-2 hover:bg-leaf transition"
              >
                <FaWhatsapp className="text-xl" />
                WhatsApp এ অর্ডার
              </a>
            </div>
          </div>
          <Link
            href={mainHref}
            className="flex-none w-32 sm:w-auto sm:flex-1 sm:max-w-[360px] aspect-square rounded-[14px] sm:rounded-[20px] overflow-hidden bg-white"
            aria-label={mainName}
          >
            <img src={mainImage} alt={mainName} fetchPriority="high" className="w-full h-full object-cover" />
          </Link>
        </div>

        {/* Side banners */}
        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-1 gap-4 md:gap-5">
          {showGhee && (
          <Link
            href={ghee ? productHref(ghee) : "/#products"}
            className="bg-leaf rounded-3xl p-6 flex items-center gap-4 min-h-[190px]"
          >
            <span className="flex-1 flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-clay">পাবনা থেকে সরাসরি</span>
              <span className="font-display text-[22px] leading-tight font-bold text-forest">খাঁটি গাওয়া ঘি</span>
              {gheeFrom && <span className="text-sm text-muted">{taka(gheeFrom)} থেকে শুরু</span>}
              <span className="text-sm font-semibold text-forest flex items-center gap-1">
                কিনুন <ChevronRight size={16} />
              </span>
            </span>
            <img src={ghee?.image || GHEE_FALLBACK_IMAGE} alt="গাওয়া ঘি" className="w-[120px] h-[120px] rounded-2xl object-cover" />
          </Link>
          )}
          {showHoney && (
          <button
            type="button"
            onClick={() => showCategory("মধু")}
            className="bg-wheat rounded-3xl p-6 flex items-center gap-4 min-h-[190px] text-left"
          >
            <span className="flex-1 flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-clay-dark">সরাসরি চাক থেকে</span>
              <span className="font-display text-[22px] leading-tight font-bold text-bark">ফুলের খাঁটি মধু</span>
              <span className="text-sm text-bark">
                লিচু · কালোজিরা · সরিষা{honeyFrom ? ` · ${taka(honeyFrom)} থেকে` : ""}
              </span>
              <span className="text-sm font-semibold text-bark flex items-center gap-1">
                কিনুন <ChevronRight size={16} />
              </span>
            </span>
            <img src={HONEY_IMAGE} alt="ফুলের মধু" className="w-[120px] h-[120px] rounded-2xl object-cover" />
          </button>
          )}
        </div>
      </div>
    </section>
  );
}
