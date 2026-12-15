"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

const navigation = [
  { name: "প্রোডাক্ট", href: "/#products" },
  { name: "আমাদের সম্পর্কে", href: "/#about" },
  { name: "রিভিউ", href: "/#testimonials" },
  { name: "অর্ডার ট্র্যাক", href: "/track-order" },
  { name: "যোগাযোগ", href: "/#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const { getTotalItems, setIsCartOpen } = useCart();
  const totalItems = getTotalItems();

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsVisible(!(y > lastScrollY.current && y > 100));
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cartButton = (
    <button
      type="button"
      onClick={() => setIsCartOpen(true)}
      aria-label={`কার্ট, ${totalItems}টি আইটেম`}
      className="relative w-11 h-11 rounded-full border border-line bg-white flex items-center justify-center text-forest hover:bg-leaf transition"
    >
      <ShoppingCart size={22} />
      {totalItems > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-700 text-white text-xs font-bold rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </button>
  );

  return (
    <nav
      className={`fixed w-full z-50 transition-transform duration-500 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Announcement bar */}
      <div className="bg-forest text-white text-xs sm:text-sm h-9 px-4 flex items-center justify-center gap-6 text-center">
        <span>শীতের খাঁটি খেজুরের গুড় এসে গেছে</span>
        <span className="hidden sm:inline text-wheat">
          সারা দেশে ক্যাশ অন ডেলিভারি
        </span>
      </div>

      <div className="bg-white border-b border-line shadow-sm">
        <div className="container mx-auto flex justify-between items-center gap-6 py-2.5 md:py-3 px-4 md:px-6">
          <Link href="/" className="flex items-center flex-none">
            <img className="md:h-14 h-11 w-auto" src="/logo.png" alt="Vaizans Organic" />
          </Link>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center lg:gap-8 md:gap-5">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-forest font-medium hover:text-forest-2 transition"
              >
                {item.name}
              </Link>
            ))}
            {cartButton}
          </div>

          {/* Mobile: cart + menu */}
          <div className="md:hidden flex items-center gap-2">
            {cartButton}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
              aria-expanded={isOpen}
              className="w-11 h-11 flex items-center justify-center text-forest"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden bg-cream border-t border-line px-6 py-4 flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="py-3 text-forest font-medium text-center"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
