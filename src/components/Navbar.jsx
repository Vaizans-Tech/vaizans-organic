"use client";

import { useEffect, useState } from "react";

import { Menu, X, ShoppingCart } from "lucide-react";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { getTotalItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // scrolling down → hide navbar
        setIsVisible(false);
      } else {
        // scrolling up → show navbar
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);
  const navigation = [
    { name: "হোম", href: "/#home" },
    { name: "প্রোডাক্ট", href: "/#products" },
    { name: "আমাদের সম্পর্কে", href: "/#about" },
    { name: "কাস্টমার রিভিউ ", href: "/#testimonials" },
    { name: "যোগাযোগ", href: "/#contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 bg-white shadow-md transition-transform duration-500 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
      style={{ fontFamily: 'var(--font-bengali), "Noto Sans Bengali", sans-serif' }}
    >
      <div className="container mx-auto flex justify-between items-center py-3 px-6">
        {/* Logo */}
        <Link href={"/"} className="flex  cursor-pointer items-center">
          <img
            className="md:h-20 h-8"
            src="/VaizanasOrganic.png"
            alt="VaizanasOrganic"
          />
          {/* <span className="text-red-500 font-extrabold">Vaizans_</span>Organic */}
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex lg:space-x-14 md:space-x-10  items-center">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-green-800 cursor-pointer hover:text-green-600 font-medium transition"
            >
              {item.name}
            </Link>
          ))}
          {/* Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-green-800 hover:text-green-600 transition"
          >
            <ShoppingCart size={24} />
            {getTotalItems() > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {getTotalItems()}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Menu Button & Cart */}
        <div className="md:hidden flex items-center gap-4 text-black">
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2"
          >
            <ShoppingCart size={24} />
            {getTotalItems() > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {getTotalItems()}
              </span>
            )}
          </button>
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-green-50 text-center  px-6 py-5 space-y-6">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block text-green-800 font-medium hover:text-green-600"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
