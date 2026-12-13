"use client";

import { motion } from "framer-motion";
import CTAButton from "./CTAButton";
import { useEffect, useState } from "react";

const slides = [
  {
    id: 5,
    image: "/bannersilder/gur-jhola.png",
    alt: "খেজুরের ঝোলা গুড়",
  },
  {
    id: 6,
    image: "/bannersilder/gur-patali.png",
    alt: "খেজুরের পাটালি গুড়",
  },
  {
    id: 7,
    image: "/bannersilder/gur-danadar.png",
    alt: "খেজুরের দানাদার গুড়",
  },
  {
    id: 1,
    image: "/bannersilder/ghee.png",
    alt: "অর্গানিক ঘি",
  },
  {
    id: 2,
    image: "/bannersilder/honey.png",
    alt: "খাঁটি মধু",
  },
  {
    id: 3,
    image: "/bannersilder/ilish.jpg",
    alt: "Elish",
  },
  {
    id: 4,
    image: "/bannersilder/tel.png",
    alt: "সরিষার তেল",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, []);

  // Manual slide navigation
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section
      id="home"
      className="bg-white min-h-[70vh] pb-8 flex items-center pt-4 md:pt-6 mx-auto"
    >
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center">
        {/* Left Content */}
        <div className="w-full md:w-1/2 text-center md:text-left space-y-6 px-4">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold text-green-900"
          >
            Vaizans Organic
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-green-800 text-lg md:text-xl text-start"
          >
            বিশ্বাস, স্বাদ ও স্বাস্থ্য একসাথে পৌঁছে দিতে আমরা অঙ্গীকারবদ্ধ।
          </motion.p>
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-green-800 text-lg md:text-xl mb-6 text-start"
          >
            আমরা সরাসরি কৃষক ও গাছিদের কাছ থেকে স্বাস্থ্যকর খাবার পৌঁছে দিই। বিশ্বাস,
            স্বাদ ও স্বাস্থ্য একসাথে আপনার ঘরে।
          </motion.p>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-green-700 mb-6 space-y-2 text-start"
          >
            <p>✅ চুয়াডাঙ্গার ঐতিহ্যবাহী খাঁটি খেজুরের গুড়</p>
            <p>✅ ১০০% খাঁটি ঘি, সম্পূর্ণ ভেজালমুক্ত</p>
            <p>✅ ১০০% খাঁটি মধু</p>
            <p>✅ ঘানি ভাঙা খাঁটি সরিষার তেল।</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <CTAButton text="অর্ডার করুন এখনই" href="#contact" />
          </motion.div>
        </div>

        {/* Right Image */}
        {/* <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-full md:w-1/2 mb-8 md:mb-0 flex justify-center"
        >
          <img src="/hero.webp" alt="অর্গানিক ঘি" className="" />
        </motion.div> */}

        {/* Right Image Slider */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-full md:w-1/2 mb-8 md:mb-0 flex justify-center"
        >
          <div className="relative w-full max-w-2xl opacity-90">
            {/* Slider Container */}
            <div className="overflow-hidden rounded-lg shadow-lg">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {slides.map((slide, index) => (
                  <div key={slide.id} className="w-full flex-shrink-0">
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            {/* <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-green-900 rounded-full p-2 shadow-lg transition-all duration-200"
              aria-label="Previous slide"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-green-900 rounded-full p-2 shadow-lg transition-all duration-200"
              aria-label="Next slide"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button> */}

            {/* Dots Indicator */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={` w-1 md:w-3 md:h-3 h-1 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? "bg-green-700 scale-125"
                      : "bg-white/80 hover:bg-white"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
