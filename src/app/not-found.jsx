"use client";

import { useState } from "react";
import { Home, Leaf } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl w-full">
        {/* 404 with Leaf replacing 0 */}
        <div className="relative mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-2 sm:gap-4">
            {/* First 4 */}
            <span className="text-7xl sm:text-8xl md:text-9xl lg:text-[12rem] font-bold text-gray-400">
              4
            </span>
            
            {/* Leaf replacing 0 */}
            <div
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className="relative transition-transform duration-300 hover:scale-110"
            >
              <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-lg relative overflow-hidden">
                <Leaf 
                  className={`w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 text-white transition-transform duration-300 ${isHovering ? 'rotate-12 scale-110' : ''}`}
                  fill="currentColor"
                />
                {/* Decorative elements - small leaves */}
                <div className="absolute -top-2 -left-2 w-8 h-8 bg-green-300 rounded-full opacity-50 blur-sm"></div>
                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-400 rounded-full opacity-50 blur-sm"></div>
              </div>
              {/* Wavy lines behind */}
              <div className="absolute inset-0 -z-10">
                <svg className="w-full h-full" viewBox="0 0 200 200" preserveAspectRatio="none">
                  <path
                    d="M0,100 Q50,80 100,100 T200,100"
                    stroke="rgba(34, 197, 94, 0.1)"
                    strokeWidth="2"
                    fill="none"
                    className="absolute top-0"
                  />
                  <path
                    d="M0,120 Q50,100 100,120 T200,120"
                    stroke="rgba(34, 197, 94, 0.1)"
                    strokeWidth="2"
                    fill="none"
                    className="absolute bottom-0"
                  />
                </svg>
              </div>
            </div>
            
            {/* Second 4 */}
            <span className="text-7xl sm:text-8xl md:text-9xl lg:text-[12rem] font-bold text-gray-400">
              4
            </span>
          </div>
          
          {/* Decorative organic elements */}
          <div className="absolute -left-8 sm:-left-12 top-1/2 -translate-y-1/2 opacity-30">
            <Leaf className="w-12 h-12 sm:w-16 sm:h-16 text-green-300 rotate-45" />
          </div>
          <div className="absolute -right-8 sm:-right-12 top-1/2 -translate-y-1/2 opacity-30">
            <Leaf className="w-10 h-10 sm:w-14 sm:h-14 text-green-300 -rotate-45" />
          </div>
        </div>

        {/* Error Message */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 sm:mb-6">
          Page Not Found
        </h2>
        <p className="text-base sm:text-lg text-gray-500 mb-8 sm:mb-12 max-w-md mx-auto">
          Sorry, the page you are looking for does not exist. Please go to the homepage to continue.
        </p>

        {/* Go Home Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
        >
          <Home className="w-5 h-5" />
          <span>Go Home</span>
        </Link>

        {/* Additional decorative elements */}
        <div className="mt-16 flex justify-center gap-4 opacity-20">
          <Leaf className="w-6 h-6 text-green-400 rotate-12" />
          <Leaf className="w-8 h-8 text-green-500 -rotate-12" />
          <Leaf className="w-6 h-6 text-green-400 rotate-45" />
        </div>
      </div>
    </div>
  );
}
