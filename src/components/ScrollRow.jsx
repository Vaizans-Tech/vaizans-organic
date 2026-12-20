"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// A horizontal swipe row with ‹ › buttons on the sides.
// A button only shows when there is more to see in that direction,
// so on wide screens where everything fits, no buttons appear.
export default function ScrollRow({ className = "", children }) {
  const ref = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    Array.from(el.children).forEach((c) => ro.observe(c));
    return () => ro.disconnect();
  }, [update, children]);

  const go = (dir) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const btn =
    "absolute top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-line shadow-md text-forest flex items-center justify-center hover:bg-leaf transition";

  return (
    <div className="relative">
      <div ref={ref} onScroll={update} className={className}>
        {children}
      </div>
      {canLeft && (
        <button type="button" onClick={() => go(-1)} aria-label="আগেরগুলো দেখুন" className={`${btn} left-0`}>
          <ChevronLeft size={22} />
        </button>
      )}
      {canRight && (
        <button type="button" onClick={() => go(1)} aria-label="আরও দেখুন" className={`${btn} right-0`}>
          <ChevronRight size={22} />
        </button>
      )}
    </div>
  );
}
