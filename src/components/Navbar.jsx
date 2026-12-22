"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronLeft, Heart, Menu, Package, Phone, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSearch, ALL, OFFER } from "@/context/SearchContext";
import { useProducts, categoriesFrom, isOnSale } from "@/lib/useProducts";
import { DELIVERY, taka } from "@/lib/delivery";
import { siteConfig } from "@/lib/siteConfig";
import { useWishlist } from "@/lib/useWishlist";
import HeaderSearch from "./HeaderSearch";
import { isProductPath } from "@/lib/productUrl";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const isProductPage = isProductPath(pathname);
  const { getTotalItems, getTotalPrice, setIsCartOpen } = useCart();
  const { showCategory } = useSearch();
  const { products } = useProducts();
  const wishlist = useWishlist();
  const totalItems = getTotalItems();
  const categories = categoriesFrom(products);
  const hasOffers = products.some(isOnSale);
  const tel = `tel:${siteConfig.phone.replace(/-/g, "")}`;

  return (
    <>
      {/* Announcement bar (scrolls away; the header below stays) */}
      {/* Desktop only: on phones the free-delivery note sits on the home page */}
      <div className="hidden md:flex bg-forest text-white text-[13px] min-h-9 px-4 py-1.5 flex-wrap items-center justify-center gap-x-7 gap-y-1 text-center">
        <span>শীতের খাঁটি খেজুরের গুড় এসে গেছে</span>
        <span className="text-wheat font-semibold">
          {taka(DELIVERY.freeThreshold)}+ অর্ডারে ঢাকায় ফ্রি ডেলিভারি
        </span>
        <span>সারা দেশে ক্যাশ অন ডেলিভারি</span>
      </div>

      <header className="sticky top-0 z-50 bg-white border-b border-line">
        {/* Desktop */}
        <div className="hidden md:flex container mx-auto px-6 lg:px-8 py-3.5 items-center gap-8">
          <Link href="/" className="flex-none" aria-label="Vaizans Organic হোম">
            <img src="/logo.png" alt="Vaizans Organic" className="h-[52px] w-auto" />
          </Link>
          <div className="flex-1 min-w-0">
            <HeaderSearch variant="desktop" />
          </div>
          <div className="flex-none flex items-center gap-5">
            <Link
              href="/track-order"
              className="flex items-center gap-2 min-h-11 font-medium text-forest hover:text-forest-2"
            >
              <Package size={22} strokeWidth={1.8} />
              অর্ডার ট্র্যাক
            </Link>
            <Link
              href="/wishlist"
              className="flex items-center gap-2 min-h-11 font-medium text-forest hover:text-forest-2"
            >
              <span className="relative flex">
                <Heart size={22} strokeWidth={1.8} />
                {wishlist.count > 0 && (
                  <span className="absolute -top-2 -right-2.5 min-w-5 h-5 px-1 rounded-full bg-red-700 text-white text-xs font-bold flex items-center justify-center">
                    {wishlist.count}
                  </span>
                )}
              </span>
              পছন্দের
            </Link>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`কার্ট, ${totalItems}টি পণ্য`}
              className="flex items-center gap-4 h-12 pl-3.5 pr-[18px] rounded-xl border border-line bg-cream text-forest font-semibold hover:bg-leaf transition"
            >
              <span className="relative flex">
                <ShoppingCart size={24} strokeWidth={1.8} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2.5 min-w-5 h-5 px-1 rounded-full bg-clay text-white text-xs font-bold flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </span>
              <span>{taka(getTotalPrice())}</span>
            </button>
          </div>
        </div>

        {/* Desktop category menu */}
        <nav aria-label="ক্যাটাগরি" className="hidden md:block border-t border-line">
          <div className="container mx-auto px-6 lg:px-8 flex flex-wrap items-center gap-x-7 min-h-[50px]">
            <button
              type="button"
              onClick={() => showCategory(ALL)}
              className="flex items-center gap-1.5 min-h-11 font-semibold text-forest hover:text-forest-2"
            >
              <Menu size={18} />
              সকল পণ্য
            </button>
            {categories.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => showCategory(c.name)}
                className="min-h-11 text-forest hover:text-forest-2"
              >
                {c.label}
              </button>
            ))}
            {hasOffers && (
              <button
                type="button"
                onClick={() => showCategory(OFFER)}
                className="min-h-11 font-semibold text-clay hover:text-clay-dark"
              >
                অফার
              </button>
            )}
            <a href={tel} className="ml-auto flex items-center gap-1.5 text-sm text-muted hover:text-forest">
              <Phone size={16} strokeWidth={1.8} />
              হটলাইন: {siteConfig.phone}
            </a>
          </div>
        </nav>

        {/* Mobile product page: back, title, cart */}
        {isProductPage && (
          <div className="md:hidden h-14 px-1.5 flex items-center justify-between">
            <button
              type="button"
              onClick={() => (window.history.length > 1 ? router.back() : router.push("/"))}
              aria-label="ফিরে যান"
              className="w-11 h-11 flex items-center justify-center text-forest"
            >
              <ChevronLeft size={24} />
            </button>
            <span className="font-semibold text-forest text-[15px]">পণ্যের বিস্তারিত</span>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`কার্ট, ${totalItems}টি পণ্য`}
              className="relative w-11 h-11 flex items-center justify-center text-forest"
            >
              <ShoppingCart size={24} strokeWidth={1.8} />
              {totalItems > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-clay text-white text-[11px] font-bold flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        )}

        {/* Mobile: logo + call, then the search bar */}
        <div className={`md:hidden px-4 pt-2 pb-2.5 flex-col gap-2 ${isProductPage ? "hidden" : "flex"}`}>
          <div className="h-11 flex items-center justify-between">
            <Link href="/" aria-label="Vaizans Organic হোম">
              <img src="/logo.png" alt="Vaizans Organic" className="h-[38px] w-auto" />
            </Link>
            <div className="flex items-center gap-2">
              <Link
                href="/wishlist"
                aria-label={`পছন্দের তালিকা, ${wishlist.count}টি পণ্য`}
                className="relative w-11 h-11 rounded-full bg-leaf text-forest flex items-center justify-center"
              >
                <Heart size={20} strokeWidth={1.8} />
                {wishlist.count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-700 text-white text-[11px] font-bold flex items-center justify-center">
                    {wishlist.count}
                  </span>
                )}
              </Link>
              <a
                href={tel}
                aria-label={`কল করুন ${siteConfig.phone}`}
                className="w-11 h-11 rounded-full bg-leaf text-forest flex items-center justify-center"
              >
                <Phone size={20} strokeWidth={1.8} />
              </a>
            </div>
          </div>
          <HeaderSearch variant="mobile" />
        </div>
      </header>
    </>
  );
}
