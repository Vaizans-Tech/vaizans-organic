"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, Package, ShoppingCart } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import { whatsappLink } from "@/lib/siteConfig";
import { isProductPath } from "@/lib/productUrl";

const item =
  "flex flex-col items-center justify-center gap-0.5 text-[11px] min-h-[68px] w-full";

// Mobile-only bottom navigation. Hidden on the dashboard and on product pages,
// which have their own sticky add-to-cart bar.
export default function BottomNav() {
  const pathname = usePathname();
  const { getTotalItems, setIsCartOpen } = useCart();
  const totalItems = getTotalItems();

  if (
    pathname?.startsWith("/dashboard") ||
    pathname === "/login" ||
    isProductPath(pathname)
  ) {
    return null;
  }

  const isHome = pathname === "/";
  const isTrack = pathname === "/track-order";

  return (
    <>
      {/* Keeps the footer clear of the fixed bar */}
      <div className="md:hidden h-[68px]" aria-hidden="true" />
      <nav
        aria-label="প্রধান মেনু"
        className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-line grid grid-cols-5 safe-area-bottom"
      >
        <Link
          href="/"
          aria-current={isHome ? "page" : undefined}
          className={`${item} ${isHome ? "text-forest font-bold" : "text-muted"}`}
        >
          <Home size={24} strokeWidth={isHome ? 2 : 1.8} />
          হোম
        </Link>
        <Link href="/#products" className={`${item} text-muted`}>
          <LayoutGrid size={24} strokeWidth={1.8} />
          ক্যাটাগরি
        </Link>
        <button type="button" onClick={() => setIsCartOpen(true)} className={`${item} text-muted`}>
          <span className="relative flex">
            <ShoppingCart size={24} strokeWidth={1.8} />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-clay text-white text-[11px] font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </span>
          কার্ট
        </button>
        <Link
          href="/track-order"
          aria-current={isTrack ? "page" : undefined}
          className={`${item} ${isTrack ? "text-forest font-bold" : "text-muted"}`}
        >
          <Package size={24} strokeWidth={isTrack ? 2 : 1.8} />
          ট্র্যাক
        </Link>
        <a
          href={whatsappLink("আসসালামু আলাইকুম, আমি অর্ডার করতে চাই।")}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} text-wa`}
        >
          <FaWhatsapp size={24} />
          WhatsApp
        </a>
      </nav>
    </>
  );
}
