import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { whatsappLink } from "@/lib/siteConfig";

// Put a photo of the gachis or the farm here (e.g. "/images/gachi.webp").
// Until then a collage of our products is shown.
const STORY_IMAGE = "";

const collage = [
  "/productsImages/gur-patali.webp",
  "/productsImages/ghee.webp",
  "/productsImages/lichu.webp",
  "/productsImages/oil.webp",
];

const points = [
  "চুয়াডাঙ্গার গাছিদের হাতে তৈরি খেজুরের গুড়",
  "পাবনার ঘোষদের তৈরি খাঁটি গাওয়া ঘি",
  "কালোজিরা, সরিষা ও লিচু ফুলের খাঁটি মধু",
];

// Short brand story on the home page
export default function AboutSection() {
  return (
    <section id="about" className="bg-cream">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-8 sm:pt-14">
        <div className="bg-white border border-line rounded-2xl sm:rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
          {STORY_IMAGE ? (
            <img src={STORY_IMAGE} alt="আমাদের গাছি" loading="lazy" className="w-full aspect-video md:aspect-auto md:h-full object-cover" />
          ) : (
            <div className="grid grid-cols-2 grid-rows-2 aspect-video md:aspect-auto md:min-h-[420px]" aria-hidden="true">
              {collage.map((src) => (
                <img key={src} src={src} alt="" loading="lazy" className="w-full h-full min-w-0 min-h-0 object-cover" />
              ))}
            </div>
          )}
          <div className="p-4 sm:p-10 lg:p-12 flex flex-col justify-center gap-2 sm:gap-4">
            <span className="font-bold text-clay text-xs sm:text-sm">আমাদের গল্প</span>
            <h2 className="font-display text-[19px] sm:text-[34px] leading-tight font-bold text-forest">
              সরাসরি গাছি আর কৃষকের কাছ থেকে আপনার ঘরে
            </h2>
            <p className="text-[13px] sm:text-base leading-relaxed sm:leading-[1.7] text-[#4A4840]">
              চুয়াডাঙ্গার ঐতিহ্যবাহী খেজুরের গুড়, দুধ থেকে তৈরি ঘি, ফুলের মধু আর ঘানি ভাঙা সরিষার তেল,
              সবই সম্পূর্ণ ভেজালমুক্ত। মাঝে কোনো দালাল নেই, তাই দামও ন্যায্য।
            </p>
            <ul className="hidden sm:flex flex-col gap-2">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-ink">
                  <Check size={20} strokeWidth={2.2} className="text-forest-2 flex-none" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 mt-1">
              <a
                href={whatsappLink("আসসালামু আলাইকুম, আপনাদের পণ্য সম্পর্কে জানতে চাই।")}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center gap-1.5 min-h-10 sm:min-h-[46px] sm:px-5 sm:border-2 sm:border-forest rounded-xl font-semibold text-[13px] sm:text-base text-forest hover:bg-leaf transition"
              >
                আমাদের সাথে কথা বলুন <ChevronRight size={18} />
              </a>
              <Link
                href="/track-order"
                className="hidden sm:inline-flex items-center min-h-[46px] px-2 font-semibold text-muted hover:text-forest"
              >
                অর্ডার ট্র্যাক করুন
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
