"use client";

import { useEffect, useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { getDefaultVariant, getVariants } from "@/lib/variants";
import { taka } from "@/lib/delivery";

// Weight + quantity picker opened from a product card.
// A bottom sheet on phones, a small centred dialog on larger screens.
export default function VariantPicker() {
  const { pickerProduct: product, closePicker, addToCart } = useCart();
  const [label, setLabel] = useState(null);
  const [qty, setQty] = useState(1);

  // Reset when a new product opens
  useEffect(() => {
    if (product) {
      setLabel(getDefaultVariant(product).label);
      setQty(1);
    }
  }, [product]);

  // Close on Escape
  useEffect(() => {
    if (!product) return;
    const onKey = (e) => e.key === "Escape" && closePicker();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [product, closePicker]);

  if (!product) return null;

  const variants = getVariants(product);
  const selected = variants.find((v) => v.label === label) || getDefaultVariant(product);

  const add = () => {
    addToCart(product, selected.label, qty, selected.price);
    closePicker();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center">
      <button
        type="button"
        aria-label="বন্ধ করুন"
        onClick={closePicker}
        className="absolute inset-0 bg-black/55"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name}: ওজন বেছে নিন`}
        className="relative w-full sm:max-w-md bg-white rounded-t-[22px] sm:rounded-2xl px-4 sm:px-6 pt-2.5 sm:pt-6 pb-5 sm:pb-6 flex flex-col gap-4 safe-area-bottom"
      >
        <span className="sm:hidden self-center w-10 h-1 rounded-full bg-[#DDD5C4]" aria-hidden="true" />
        <div className="flex items-center gap-3">
          <img src={product.image} alt="" className="w-16 h-16 rounded-xl object-cover flex-none" />
          <div className="flex-1 min-w-0">
            <p className="font-bold text-forest text-base leading-snug">{product.name}</p>
            <p className="text-[13px] text-muted">ওজন বেছে নিন</p>
          </div>
          <button
            type="button"
            onClick={closePicker}
            aria-label="বন্ধ করুন"
            className="hidden sm:flex w-10 h-10 rounded-full items-center justify-center text-muted hover:bg-cream"
          >
            <X size={20} />
          </button>
        </div>

        <div role="group" aria-label="ওজন" className="flex flex-wrap gap-2">
          {variants.map((v) => {
            const on = v.label === selected.label;
            return (
              <button
                key={v.label}
                type="button"
                onClick={() => setLabel(v.label)}
                aria-pressed={on}
                className={`min-h-12 px-3.5 py-1 rounded-xl text-left leading-tight transition ${
                  on
                    ? "border-2 border-forest bg-leaf"
                    : "border border-[#DDD5C4] bg-white hover:border-forest"
                }`}
              >
                <span className="block text-sm font-semibold text-forest">{v.label}</span>
                <span className="block text-xs text-muted">{taka(v.price)}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center border border-[#DDD5C4] rounded-xl h-[50px]">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="কমান"
              className="w-[46px] h-full flex items-center justify-center text-forest disabled:opacity-40"
              disabled={qty <= 1}
            >
              <Minus size={18} />
            </button>
            <span className="min-w-6 text-center font-bold text-base" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(100, q + 1))}
              aria-label="বাড়ান"
              className="w-[46px] h-full flex items-center justify-center text-forest"
            >
              <Plus size={18} />
            </button>
          </div>
          <button
            type="button"
            onClick={add}
            className="flex-1 h-[50px] rounded-xl bg-forest hover:bg-forest-2 text-white font-bold text-[15px] transition"
          >
            কার্টে যোগ · {taka(selected.price * qty)}
          </button>
        </div>
      </div>
    </div>
  );
}
