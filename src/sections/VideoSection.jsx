"use client";
import { motion } from "framer-motion";
import React, { useEffect } from "react";

const VideoUrl = [
  "https://www.facebook.com/reel/1321954059429579",
  "https://www.facebook.com/reel/1830355297577800",
  "https://www.facebook.com/reel/1347452420078560",
];

const VideoSection = () => {
  // Replace this with your Facebook Reels/video URL

  useEffect(() => {
    // Re-render Facebook plugin when component loads
    if (window.FB) {
      window.FB.XFBML.parse();
    }
  }, []);

  return (
    <section className="pt-16 bg-white">
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-green-900 mb-12"
        >
          ভিডিও সমূহ
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className=" flex flex-wrap max-w-[1200px] mx-auto"
        >
          {VideoUrl.map((url, index) => (
            <div key={index} className="mx-auto rounded-lg  ">
              <iframe
                src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
                  url
                )}&show_text=false&width=500&height=600`}
                width="100%"
                height="400"
                style={{ border: "none", overflow: "hidden" }}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                title={`Facebook Reel ${index + 1}`}
              ></iframe>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
