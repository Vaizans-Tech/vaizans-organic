"use client";

import { siteConfig } from "@/lib/siteConfig";
import ScrollRow from "@/components/ScrollRow";

// Real customer reviews only: what customers told us after ordering, and
// screenshots of their Facebook comments. No made-up star averages.
const reviews = [
  {
    name: "মাহবুব হাসান",
    place: "ঢাকা · অর্গানিক ঘি",
    text: "আমি তাদের অর্গানিক ঘি নিয়েছি। স্বাদে দারুণ, একেবারে খাঁটি মনে হয়েছে। পরিবারের সবাই খুব পছন্দ করেছে।",
  },
  {
    name: "সাবরিনা রহমান",
    place: "ফেনী · নদীর ইলিশ",
    text: "নদীর ইলিশের অর্ডার দিয়েছিলাম। একেবারে ফ্রেশ এবং টাটকা মাছ পেয়েছি। সত্যি অসাধারণ সার্ভিস!",
  },
  {
    name: "রুবেল মিয়া",
    place: "চট্টগ্রাম",
    text: "অর্গানিক প্রোডাক্টের জন্য অনেকদিন ধরে খুঁজছিলাম। Vaizans Organic আমার বিশ্বাস অর্জন করেছে।",
  },
  {
    name: "ফারহানা হক",
    place: "সিলেট · অর্গানিক চাল",
    text: "তাদের অর্গানিক চাল অর্ডার করেছিলাম। রান্নার পর ভাতের ঘ্রাণ ও স্বাদ দারুণ ছিল।",
  },
  {
    name: "মোহাম্মদ হোসেন",
    place: "কুমিল্লা",
    text: "সব প্রোডাক্ট একেবারে ফ্রেশ এবং প্রাকৃতিক। বাজার থেকে আলাদা মানের জিনিস পেয়েছি।",
  },
];

// Screenshots of customer comments on our Facebook posts
const photoReviews = [
  { image: "/testimonials/img2.png", alt: "Facebook এ ঘি নিয়ে কাস্টমারের পোস্ট", topic: "ঘি" },
  { image: "/testimonials/img5.png", alt: "Facebook কমেন্ট: অর্গানিক পণ্য আর ঘি নিয়ে কাস্টমারদের মতামত", topic: "ঘি" },
  { image: "/testimonials/img3.png", alt: "Facebook কমেন্ট: এই ঘি গুণে মানে অসাধারণ", topic: "ঘি" },
  { image: "/testimonials/img1.png", alt: "Facebook কমেন্ট: ইলিশ মাছ খেয়ে কাস্টমারদের মতামত", topic: "ইলিশ" },
  { image: "/testimonials/img4.png", alt: "Facebook কমেন্ট: মেঘনার ইলিশ নিয়ে কাস্টমারদের মতামত", topic: "ইলিশ" },
];

const row =
  "flex sm:grid gap-2.5 sm:gap-5 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-cream">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-8 sm:pt-14 flex flex-col gap-3 sm:gap-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl sm:text-3xl font-bold text-forest">কাস্টমাররা যা বলছেন</h2>
            <p className="hidden sm:block text-muted mt-0.5">অর্ডারের পর আর Facebook এ পাওয়া আসল রিভিউ</p>
          </div>
          {siteConfig.facebook && (
            <a
              href={siteConfig.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] sm:text-[15px] font-semibold text-forest border border-forest rounded-xl min-h-10 sm:min-h-11 px-3 sm:px-4 inline-flex items-center hover:bg-leaf transition"
            >
              Facebook এ রিভিউ দিন
            </a>
          )}
        </div>

        {/* Facebook comment screenshots */}
        <ScrollRow className={`${row} sm:grid-cols-2 lg:grid-cols-3`}>
          {photoReviews.map((p) => (
            <figure
              key={p.image}
              className="flex-none w-[280px] sm:w-auto bg-[#242526] border border-line rounded-[14px] sm:rounded-[18px] overflow-hidden flex flex-col"
            >
              <img
                src={p.image}
                alt={p.alt}
                loading="lazy"
                className="w-full h-[170px] sm:h-[230px] object-contain object-top"
              />
              <figcaption className="mt-auto bg-white px-3 sm:px-[18px] py-2 sm:py-3 flex items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-semibold text-forest">Facebook রিভিউ</span>
                <span className="text-muted">{p.topic}</span>
              </figcaption>
            </figure>
          ))}
        </ScrollRow>

        {/* What customers told us */}
        <ScrollRow className={`${row} sm:grid-cols-2 lg:grid-cols-3`}>
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="flex-none w-[250px] sm:w-auto bg-white border border-line rounded-[14px] sm:rounded-[18px] p-3.5 sm:p-6 flex flex-col gap-2.5 sm:gap-3"
            >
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
        </ScrollRow>
      </div>
    </section>
  );
}
