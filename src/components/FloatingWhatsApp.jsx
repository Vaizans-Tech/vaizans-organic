"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/lib/siteConfig";

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const [pageUrl, setPageUrl] = useState("");

  // Read the URL after mount so server and client render the same markup
  useEffect(() => {
    setPageUrl(window.location.href);
  }, [pathname]);

  if (pathname?.startsWith("/dashboard") || pathname === "/login") {
    return null;
  }

  // On a product page the mobile sticky bar already has a WhatsApp button
  const isProductPage = pathname?.startsWith("/pages/productDetails");

  const message = isProductPage
    ? `আসসালামু আলাইকুম, আমি এই প্রোডাক্টটি অর্ডার করতে চাই: ${pageUrl}`
    : "আসসালামু আলাইকুম, আমি অর্ডার করতে চাই।";

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp এ মেসেজ করুন"
      className={`fixed right-4 bottom-4 md:right-6 md:bottom-6 z-40 items-center gap-2 rounded-full bg-[#146C3A] hover:bg-[#0F5A30] text-white font-semibold shadow-lg shadow-green-900/30 px-4 py-3 md:px-5 transition ${
        isProductPage ? "hidden md:flex" : "flex"
      }`}
    >
      <FaWhatsapp className="text-2xl" />
      <span className="hidden sm:inline">অর্ডার করতে মেসেজ দিন</span>
    </a>
  );
}
