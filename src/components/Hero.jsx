"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/lib/siteConfig";
import { getDefaultVariant } from "@/lib/variants";

// Products shown in the hero picker, in this order.
// The first one is the main offer (patali gur).
const showcase = [
  { id: 11, name: "খেজুরের পাটালি গুড়", image: "/productsImages/gur-patali.webp" },
  { id: 10, name: "খেজুরের ঝোলা গুড়", image: "/productsImages/gur-jhola.webp" },
  { id: 12, name: "খেজুরের দানাদার গুড়", image: "/productsImages/gur-danadar.webp" },
  { id: 2, name: "অর্গানিক খাঁটি ঘি", image: "/productsImages/ghee.webp" },
  { id: 7, name: "লিচু ফুলের মধু", image: "/productsImages/lichu.webp" },
];

const AUTO_ADVANCE_MS = 5000;

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [prices, setPrices] = useState({}); // id -> { label, price }

  // Prices come from the database, so the hero never shows a stale price
  useEffect(() => {
    fetch("/api/products?status=available")
      .then((res) => res.json())
      .then((data) => {
        if (!data.success) return;
        const map = {};
        for (const p of data.products) {
          const v = getDefaultVariant(p);
          map[p.id] = { label: v.label, price: v.price };
        }
        setPrices(map);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(
      () => setActive((i) => (i + 1) % showcase.length),
      AUTO_ADVANCE_MS
    );
    return () => clearInterval(t);
  }, [paused]);

  const current = showcase[active];
  const price = prices[current.id];

  return (
    <section id="home" className="bg-cream">
      <div className="container mx-auto px-4 md:px-6 pt-6 pb-10 md:pt-12 md:pb-14 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-5 md:gap-6 order-2 md:order-1"
        >
          <span className="self-start bg-sand text-clay-dark font-semibold text-sm px-3.5 py-1.5 rounded-full">
            চুয়াডাঙ্গা থেকে সরাসরি · শীতের মৌসুম
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] leading-[1.15] font-bold text-forest">
            গাছির হাতে তৈরি
            <br />
            <span className="text-clay">খাঁটি খেজুরের গুড়</span>
          </h1>
          <p className="text-base md:text-lg leading-relaxed text-[#4A4840] max-w-[520px]">
            ভোরের তাজা রস, মাটির চুলায় জ্বাল — কোনো চিনি বা কেমিক্যাল ছাড়া।
            সরাসরি গাছিদের কাছ থেকে আপনার ঘরে।
          </p>

          {price && (
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <span className="text-muted">{current.name}</span>
              <span className="font-display text-3xl md:text-4xl font-bold text-forest">
                ৳{price.price.toLocaleString("en-BD")}
              </span>
              <span className="text-muted">/ {price.label}</span>
            </div>
          )}

          <div className="flex gap-3 flex-wrap">
            <Link
              href={`/pages/productDetails/${current.id}`}
              className="bg-forest hover:bg-forest-2 text-white font-semibold text-base md:text-lg px-7 min-h-12 rounded-xl inline-flex items-center transition"
            >
              এখনই অর্ডার করুন
            </Link>
            <a
              href={whatsappLink("আসসালামু আলাইকুম, আমি অর্ডার করতে চাই।")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border-2 border-wa text-wa font-semibold text-base md:text-lg px-5 min-h-12 rounded-xl inline-flex items-center gap-2.5 hover:bg-leaf transition"
            >
              <FaWhatsapp className="text-xl" />
              WhatsApp এ অর্ডার
            </a>
          </div>
        </motion.div>

        {/* Product picker */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="order-1 md:order-2"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Link
            href={`/pages/productDetails/${current.id}`}
            className="block bg-sand rounded-3xl p-3 md:p-7"
            aria-label={current.name}
          >
            <div className="relative w-full max-w-[260px] sm:max-w-[360px] md:max-w-[480px] mx-auto aspect-square rounded-2xl overflow-hidden">
              {showcase.map((item, i) => (
                <Image
                  key={item.id}
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 90vw, 480px"
                  priority={i === 0}
                  className={`object-cover transition-opacity duration-500 ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </Link>

          <div className="flex gap-2.5 md:gap-3 justify-center mt-4">
            {showcase.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActive(i);
                  setPaused(true);
                }}
                aria-label={item.name}
                aria-pressed={i === active}
                className={`relative w-14 h-14 md:w-[72px] md:h-[72px] rounded-xl overflow-hidden bg-white transition ${
                  i === active
                    ? "border-[3px] border-forest"
                    : "border border-[#DDD5C4] opacity-80 hover:opacity-100"
                }`}
              >
                <Image src={item.image} alt="" fill sizes="72px" className="object-cover" />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
