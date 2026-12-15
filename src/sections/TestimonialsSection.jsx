"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "মাহবুব হাসান",
    profile: "/profile/img2.png",
    feedback:
      "আমি তাদের অর্গানিক ঘি নিয়েছি। স্বাদে দারুণ, একেবারে খাঁটি মনে হয়েছে। পরিবারের সবাই খুব পছন্দ করেছে।",
    location: "ঢাকা",
  },
  {
    id: 2,
    name: "সাবরিনা রহমান",
    profile: "/profile/img2.png",
    feedback:
      "নদীর ইলিশের অর্ডার দিয়েছিলাম। একেবারে ফ্রেশ এবং টাটকা মাছ পেয়েছি। সত্যি অসাধারণ সার্ভিস!",
    location: "ফেনী",
  },
  {
    id: 3,
    name: "রুবেল মিয়া",
    profile: "/profile/img2.png",
    feedback:
      "অর্গানিক প্রোডাক্টের জন্য অনেকদিন ধরে খুঁজছিলাম। Vaizans Organic আমার বিশ্বাস অর্জন করেছে।",
    location: "চট্টগ্রাম",
  },
  {
    id: 4,
    name: "ফারহানা হক",
    profile: "/profile/img2.png",
    feedback:
      "তাদের অর্গানিক চাল অর্ডার করেছিলাম। রান্নার পর ভাতের ঘ্রাণ ও স্বাদ দারুণ ছিল।",
    location: "সিলেট",
  },
  {
    id: 5,
    name: "মোহাম্মদ হোসেন",
    profile: "/profile/img2.png",
    feedback:
      "সব প্রোডাক্ট একেবারে ফ্রেশ এবং প্রাকৃতিক। বাজার থেকে আলাদা মানের জিনিস পেয়েছি।",
    location: "কুমিল্লা",
  },
];

// Customer review videos on Facebook
const reviewVideos = [
  "https://www.facebook.com/reel/1321954059429579",
  "https://www.facebook.com/reel/1830355297577800",
  "https://www.facebook.com/reel/1347452420078560",
];

const testimonialsImage = [
  "/testimonials/img1.png",
  "/testimonials/img2.png",
  "/testimonials/img4.png",
  "/testimonials/img5.png",
  "/testimonials/img3.png",
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-white scroll-mt-28">
      <div className="container mx-auto  px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl md:text-4xl font-bold text-forest mb-12"
        >
          আমাদের কাস্টমারদের রিভিউ
          {/* অভিজ্ঞতা */}
        </motion.h2>

        <div className="flex flex-wrap-reverse gap-4 justify-center">
          {testimonialsImage.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className=" rounded flex flex-col items-center text-center"
            >
              <img
                src={image}
                alt="image"
                className="rounded object-cover h-auto w-full"
              />
            </motion.div>
          ))}
        </div>

        {/* Review videos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap gap-4 justify-center max-w-[1200px] mx-auto mt-12"
        >
          {reviewVideos.map((url, index) => (
            <div key={url} className="rounded-lg overflow-hidden">
              <iframe
                src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
                  url
                )}&show_text=false&width=500&height=600`}
                width="100%"
                height="400"
                style={{ border: "none", overflow: "hidden" }}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                title={`কাস্টমার রিভিউ ভিডিও ${index + 1}`}
              ></iframe>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
