"use client";

import { Star } from "lucide-react";
import { useProducts } from "@/lib/useProducts";
import { siteConfig } from "@/lib/siteConfig";
import ScrollRow from "@/components/ScrollRow";

// Customer words shown on the home page. Only reviews of products we sell now.
const reviews = [
  {
    name: "মাহবুব হাসান",
    place: "ঢাকা · অর্গানিক ঘি",
    text: "আমি তাদের অর্গানিক ঘি নিয়েছি। স্বাদে দারুণ, একেবারে খাঁটি মনে হয়েছে। পরিবারের সবাই খুব পছন্দ করেছে।",
  },
  {
    name: "রুবেল মিয়া",
    place: "চট্টগ্রাম",
    text: "অর্গানিক প্রোডাক্টের জন্য অনেকদিন ধরে খুঁজছিলাম। Vaizans Organic আমার বিশ্বাস অর্জন করেছে।",
  },
];

// Facebook post screenshot from a customer
const photoReview = { image: "/testimonials/img2.png", name: "Fariha vlog", source: "Facebook রিভিউ" };

const Stars = ({ size = 16 }) => (
  <span className="flex gap-0.5" aria-hidden="true">
    {Array.from({ length: 5 }, (_, i) => (
      <Star key={i} size={size} className="fill-[#D99A0B] text-[#D99A0B]" />
    ))}
  </span>
);

export default function TestimonialsSection() {
  const { products } = useProducts();
  // Overall rating from the product ratings, weighted by their review counts
  const totalReviews = products.reduce((s, p) => s + (p.reviews || 0), 0);
  const average = totalReviews
    ? products.reduce((s, p) => s + (p.rating || 0) * (p.reviews || 0), 0) / totalReviews
    : 0;

  return (
    <section id="testimonials" className="bg-cream">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-8 sm:pt-14 flex flex-col gap-3 sm:gap-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-xl sm:text-3xl font-bold text-forest">কাস্টমাররা যা বলছেন</h2>
            <p className="hidden sm:block text-muted mt-0.5">অর্ডারের পর আর Facebook এ পাওয়া আসল রিভিউ</p>
          </div>
          {totalReviews > 0 && (
            <span className="sm:hidden flex items-center gap-1 text-[13px] text-muted">
              <Star size={15} className="fill-[#D99A0B] text-[#D99A0B]" aria-hidden="true" />
              <b className="text-ink">{average.toFixed(1)}</b> · {totalReviews}টি রিভিউ
            </span>
          )}
        </div>

        <ScrollRow className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {/* Rating summary (tablet and desktop) */}
          {totalReviews > 0 && (
            <div className="hidden sm:flex bg-leaf rounded-[18px] px-6 py-7 flex-col items-start gap-2">
              <span className="font-display text-[56px] leading-none font-bold text-forest">{average.toFixed(1)}</span>
              <span role="img" aria-label={`৫ এর মধ্যে ${average.toFixed(1)}`}>
                <Stars size={20} />
              </span>
              <span className="font-semibold text-ink">{totalReviews}টি রিভিউ থেকে</span>
              <span className="text-sm text-[#4A4840]">আমাদের থেকে কিনেছেন? আপনার অভিজ্ঞতা জানান।</span>
              {siteConfig.facebook && (
                <a
                  href={siteConfig.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto bg-forest hover:bg-forest-2 text-white font-semibold min-h-11 px-[18px] rounded-xl inline-flex items-center transition"
                >
                  Facebook এ রিভিউ দিন
                </a>
              )}
            </div>
          )}

          {reviews.map((r) => (
            <figure
              key={r.name}
              className="flex-none w-[250px] sm:w-auto bg-white border border-line rounded-[14px] sm:rounded-[18px] p-3.5 sm:p-6 flex flex-col gap-2.5 sm:gap-3"
            >
              <span className="hidden sm:block" role="img" aria-label="৫ তারকা">
                <Stars />
              </span>
              <blockquote className="text-sm sm:text-base leading-relaxed text-ink">“{r.text}”</blockquote>
              <figcaption className="mt-auto flex items-center gap-2.5">
                <span className="w-[34px] h-[34px] sm:w-10 sm:h-10 rounded-full bg-sand text-clay-dark text-[13px] sm:text-base font-bold flex items-center justify-center flex-none">
                  {r.name.slice(0, 2)}
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="font-semibold text-[13px] sm:text-base text-forest">{r.name}</span>
                  <span className="text-xs sm:text-[13px] text-muted">{r.place}</span>
                </span>
              </figcaption>
            </figure>
          ))}

          <figure className="flex-none w-[200px] sm:w-auto bg-white border border-line rounded-[14px] sm:rounded-[18px] overflow-hidden flex flex-col">
            <img
              src={photoReview.image}
              alt="Facebook এ ঘি নিয়ে কাস্টমারের পোস্ট"
              loading="lazy"
              className="w-full h-[150px] sm:h-[250px] object-cover object-top"
            />
            <figcaption className="px-3 sm:px-[18px] py-2 sm:py-3.5 flex items-center justify-between gap-2 text-xs sm:text-sm">
              <span className="font-semibold text-forest">{photoReview.name}</span>
              <span className="text-muted">{photoReview.source}</span>
            </figcaption>
          </figure>
        </ScrollRow>
      </div>
    </section>
  );
}
