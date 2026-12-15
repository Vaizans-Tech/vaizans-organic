"use client";
import { motion } from "framer-motion";
import React from "react";

// Our own videos, served from public/videos
const localVideos = [
  {
    src: "/videos/khejur-gur-promo.mp4",
    title: "চুয়াডাঙ্গার খাঁটি খেজুরের গুড়",
  },
  {
    src: "/videos/ghee-reel-pabna.mp4",
    poster: "/videos/ghee-reel-pabna.jpg",
    title: "পাবনার খাঁটি ঘি",
  },
];


const VideoSection = () => {
  return (
    <section className="pt-16 bg-white">
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl md:text-4xl font-bold text-forest mb-12"
        >
          ভিডিও সমূহ
        </motion.h2>

        {/* Our videos */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[760px] mx-auto"
        >
          {localVideos.map((video) => (
            <figure key={video.src} className="flex flex-col gap-3">
              <video
                src={video.src}
                poster={video.poster}
                controls
                playsInline
                preload="metadata"
                className="w-full aspect-[9/16] bg-black rounded-2xl shadow-lg object-contain"
              >
                আপনার ব্রাউজার ভিডিও সাপোর্ট করে না।
              </video>
              <figcaption className="font-semibold text-green-900">
                {video.title}
              </figcaption>
            </figure>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default VideoSection;
