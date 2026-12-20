"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import ScrollRow from "@/components/ScrollRow";

// Reels: our own videos (play here on tap) and customer review reels on Facebook
const videos = [
  {
    title: "চুয়াডাঙ্গার খাঁটি খেজুরের গুড়",
    tag: "আমাদের ভিডিও",
    src: "/videos/khejur-gur-promo.mp4",
    poster: "/productsImages/gur-patali.webp",
  },
  {
    title: "পাবনার খাঁটি ঘি",
    tag: "আমাদের ভিডিও",
    src: "/videos/ghee-reel-pabna.mp4",
    poster: "/videos/ghee-reel-pabna.jpg",
  },
  { title: "কাস্টমার রিভিউ রিল ১", tag: "কাস্টমার রিভিউ", href: "https://www.facebook.com/reel/1321954059429579" },
  { title: "কাস্টমার রিভিউ রিল ২", tag: "কাস্টমার রিভিউ", href: "https://www.facebook.com/reel/1830355297577800" },
  { title: "কাস্টমার রিভিউ রিল ৩", tag: "কাস্টমার রিভিউ", href: "https://www.facebook.com/reel/1347452420078560" },
];

const card =
  "relative block w-[140px] h-[248px] sm:w-[214px] sm:h-[380px] rounded-[14px] sm:rounded-[18px] overflow-hidden bg-forest";

function Overlay({ v }) {
  return (
    <>
      <span
        className={`absolute top-2 left-2 sm:top-3 sm:left-3 text-white text-[10px] sm:text-xs font-bold px-2 sm:px-2.5 py-0.5 rounded-full ${
          v.href ? "bg-wa" : "bg-clay"
        }`}
      >
        {v.tag}
      </span>
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-[60px] sm:h-[60px] rounded-full bg-white/90 text-forest flex items-center justify-center">
        <Play size={22} className="fill-current ml-0.5" />
      </span>
    </>
  );
}

export default function VideoSection() {
  const [playing, setPlaying] = useState(null);

  return (
    <section id="videos" className="bg-cream">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-8 sm:pt-14 pb-10 sm:pb-16 flex flex-col gap-3 sm:gap-5">
        <div>
          <h2 className="font-display text-xl sm:text-3xl font-bold text-forest">ভিডিওতে দেখুন</h2>
          <p className="hidden sm:block text-muted mt-0.5">কীভাবে তৈরি হয়, আর কাস্টমাররা কী বলছেন</p>
        </div>
        <ScrollRow className="flex gap-2.5 sm:gap-5 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-1">
          {videos.map((v, i) => (
            <figure key={v.title} className="flex-none flex flex-col gap-1.5 sm:gap-2.5 m-0">
              {v.href ? (
                // Facebook reels open on Facebook
                <a
                  href={v.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`ভিডিও দেখুন (Facebook): ${v.title}`}
                  className={card}
                >
                  <Overlay v={v} />
                </a>
              ) : playing === i ? (
                <video
                  src={v.src}
                  poster={v.poster}
                  controls
                  autoPlay
                  playsInline
                  className={`${card} object-contain bg-black`}
                >
                  আপনার ব্রাউজার ভিডিও সাপোর্ট করে না।
                </video>
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(i)}
                  aria-label={`ভিডিও চালান: ${v.title}`}
                  className={card}
                >
                  <img src={v.poster} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                  <Overlay v={v} />
                </button>
              )}
              <figcaption className="w-[140px] sm:w-[214px] font-semibold text-forest text-xs sm:text-[15px] leading-snug">
                {v.title}
              </figcaption>
            </figure>
          ))}
        </ScrollRow>
      </div>
    </section>
  );
}
