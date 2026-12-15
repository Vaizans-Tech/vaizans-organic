"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// Home page shortcut to /track-order; that page reads these query params
// and looks the order up straight away.
export default function TrackOrderBand() {
  const router = useRouter();
  const [orderNumber, setOrderNumber] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      orderNumber: orderNumber.trim(),
      phone: phone.trim(),
    });
    router.push(`/track-order?${params}`);
  };

  const inputClass =
    "h-12 rounded-xl border border-[#B9CBB5] bg-white px-4 text-base text-ink focus:outline-none focus:ring-2 focus:ring-forest";

  return (
    <section className="bg-cream">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="bg-leaf rounded-3xl p-6 md:p-9 flex flex-col lg:flex-row gap-6 lg:items-center lg:justify-between">
          <div className="lg:max-w-sm">
            <h2 className="font-display text-2xl md:text-[28px] font-bold text-forest mb-1.5">
              আপনার অর্ডার কোথায়?
            </h2>
            <p className="text-[#3F4A3C]">
              অর্ডার নম্বর আর অর্ডারের সময় দেওয়া মোবাইল নম্বর দিয়ে স্ট্যাটাস দেখুন।
            </p>
          </div>
          <form
            onSubmit={handleSubmit}
            className="flex-1 lg:max-w-2xl grid sm:grid-cols-[1fr_1fr_auto] gap-3 items-end"
          >
            <label className="flex flex-col gap-1.5 text-sm text-[#3F4A3C]">
              অর্ডার নম্বর
              <input
                required
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="ORD-XXXXXXX-XXXX"
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm text-[#3F4A3C]">
              মোবাইল নম্বর
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01XXXXXXXXX"
                className={inputClass}
              />
            </label>
            <button
              type="submit"
              className="h-12 px-6 rounded-xl bg-forest hover:bg-forest-2 text-white font-semibold transition"
            >
              ট্র্যাক করুন
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
