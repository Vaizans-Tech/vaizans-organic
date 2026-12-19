"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useProducts } from "@/lib/useProducts";
import { getDefaultVariant } from "@/lib/variants";
import { DELIVERY, isFreeDelivery, taka } from "@/lib/delivery";
import { productHref, useAddProduct } from "./ProductCard";
import OrderForm from "./OrderForm";

// Cart drawer: free-delivery progress, items, suggestions, delivery area and checkout
export default function CartModal() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getTotalItems,
    getTotalPrice,
    getDeliveryCharge,
    deliveryZone,
    setDeliveryZone,
    isCartOpen,
    setIsCartOpen,
  } = useCart();
  const { products } = useProducts();
  const addProduct = useAddProduct();
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);

  // Close on Escape
  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsCartOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isCartOpen, setIsCartOpen]);

  const subtotal = getTotalPrice();
  const charge = getDeliveryCharge();
  const free = isFreeDelivery(subtotal, deliveryZone);
  const pct = Math.min(100, Math.round((subtotal / DELIVERY.freeThreshold) * 100));
  const freeText =
    deliveryZone !== "inside"
      ? `ঢাকার বাইরে ডেলিভারি চার্জ ${taka(DELIVERY.outside)}। ফ্রি ডেলিভারি শুধু ঢাকার ভেতরে।`
      : free
      ? "অভিনন্দন! আপনি ফ্রি ডেলিভারি পাচ্ছেন।"
      : `আর ${taka(DELIVERY.freeThreshold - subtotal)} কিনলে ঢাকায় ফ্রি ডেলিভারি`;

  // Up to 3 products that are not in the cart yet
  const inCart = new Set(cartItems.map((i) => String(i.productId)));
  const suggestions = products
    .filter((p) => !inCart.has(String(p._id || p.id)))
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 3);

  const zoneButton = (zone, label) => (
    <button
      type="button"
      onClick={() => setDeliveryZone(zone)}
      aria-pressed={deliveryZone === zone}
      className={`h-[34px] rounded-lg text-[13px] font-semibold text-forest transition ${
        deliveryZone === zone ? "bg-white shadow-sm" : "hover:bg-white/60"
      }`}
    >
      {label}
    </button>
  );

  return (
    <>
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/50 z-50"
              aria-hidden="true"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="কার্ট"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
              className="fixed right-0 top-0 h-full w-full sm:max-w-md bg-cream z-50 flex flex-col"
            >
              {/* Header */}
              <div className="h-14 flex-none bg-white border-b border-line flex items-center justify-between pl-4 pr-1.5">
                <h2 className="font-display text-[19px] font-bold text-forest">
                  আমার কার্ট{" "}
                  <span className="font-medium text-muted text-[15px]">
                    ({getTotalItems()}টি পণ্য)
                  </span>
                </h2>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="কার্ট বন্ধ করুন"
                  className="w-11 h-11 rounded-full flex items-center justify-center text-forest hover:bg-cream"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-4 py-3.5 flex flex-col gap-3.5">
                {cartItems.length > 0 && (
                  <div className="bg-white border border-line rounded-[14px] px-3.5 py-3 flex flex-col gap-2">
                    <span className="text-[13px] text-ink">{freeText}</span>
                    {deliveryZone === "inside" && (
                      <div
                        role="progressbar"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={pct}
                        aria-label="ফ্রি ডেলিভারির অগ্রগতি"
                        className="h-2 rounded bg-line overflow-hidden"
                      >
                        <div className="h-full bg-forest-2 rounded transition-all" style={{ width: `${pct}%` }} />
                      </div>
                    )}
                  </div>
                )}

                {cartItems.length === 0 ? (
                  <div className="flex flex-col items-center text-center py-12 gap-3 text-muted">
                    <ShoppingBag size={52} strokeWidth={1.4} className="text-[#CFC6B4]" />
                    <p className="font-semibold text-ink">আপনার কার্ট খালি</p>
                    <button
                      type="button"
                      onClick={() => setIsCartOpen(false)}
                      className="min-h-11 px-5 rounded-xl border border-forest text-forest font-semibold hover:bg-leaf"
                    >
                      কেনাকাটা শুরু করুন
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div key={item.id} className="bg-white border border-line rounded-[14px] p-2.5 flex gap-3">
                      <img src={item.image} alt="" className="w-[78px] h-[78px] rounded-[10px] object-cover flex-none" />
                      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                        <div className="flex items-start justify-between gap-1.5">
                          <Link
                            href={productHref({ id: item.productId })}
                            onClick={() => setIsCartOpen(false)}
                            className="font-semibold text-forest leading-snug hover:text-forest-2"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`${item.name} সরিয়ে ফেলুন`}
                            className="flex-none w-9 h-9 -mt-1.5 -mr-1.5 rounded-lg flex items-center justify-center text-[#77746A] hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 size={17} strokeWidth={1.8} />
                          </button>
                        </div>
                        <span className="text-xs text-muted">
                          {item.variant} · {taka(item.price)}
                        </span>
                        <div className="flex items-center justify-between mt-auto pt-1">
                          <div className="flex items-center border border-[#DDD5C4] rounded-[10px] h-9">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              aria-label="কমান"
                              className="w-[34px] h-full flex items-center justify-center text-forest"
                            >
                              <Minus size={14} strokeWidth={2.6} />
                            </button>
                            <span className="min-w-[18px] text-center font-bold" aria-live="polite">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, Math.min(100, item.quantity + 1))}
                              aria-label="বাড়ান"
                              className="w-[34px] h-full flex items-center justify-center text-forest"
                            >
                              <Plus size={14} strokeWidth={2.6} />
                            </button>
                          </div>
                          <span className="font-display font-bold text-[17px] text-forest">{taka(item.total)}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}

                {suggestions.length > 0 && (
                  <section className="flex flex-col gap-2.5 pt-1">
                    <h3 className="font-display text-[17px] font-bold text-forest">এগুলোও নিতে পারেন</h3>
                    <div className="flex gap-2.5 overflow-x-auto no-scrollbar -mx-4 px-4">
                      {suggestions.map((p) => {
                        const v = getDefaultVariant(p);
                        return (
                          <div
                            key={p._id || p.id}
                            className="flex-none w-[140px] bg-white border border-line rounded-xl overflow-hidden flex flex-col"
                          >
                            <img src={p.image} alt="" className="w-full h-24 object-cover" />
                            <div className="p-2 flex flex-col gap-1 flex-1">
                              <span className="text-[13px] font-semibold leading-snug text-forest">{p.name}</span>
                              <div className="flex items-center justify-between mt-auto">
                                <span className="text-xs text-muted">
                                  <b className="text-ink text-[13px]">{taka(v.price)}</b> / {v.label}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => addProduct(p)}
                                  aria-label={`${p.name} কার্টে যোগ করুন`}
                                  className="w-8 h-8 rounded-[10px] bg-forest text-white flex items-center justify-center"
                                >
                                  <Plus size={16} strokeWidth={2.6} />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}
              </div>

              {/* Summary + checkout */}
              {cartItems.length > 0 && (
                <div className="flex-none bg-white border-t border-line px-4 pt-3 pb-4 flex flex-col gap-2 safe-area-bottom">
                  <div role="group" aria-label="ডেলিভারি এলাকা" className="grid grid-cols-2 gap-1.5 bg-[#F4EFE4] rounded-[10px] p-[3px]">
                    {zoneButton("inside", "ঢাকার ভেতরে")}
                    {zoneButton("outside", "ঢাকার বাইরে")}
                  </div>
                  <p className="text-[13px] text-muted">
                    সাবটোটাল {taka(subtotal)} · ডেলিভারি {charge === 0 ? "ফ্রি" : taka(charge)}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      setIsOrderFormOpen(true);
                    }}
                    className="h-[52px] rounded-[14px] bg-forest hover:bg-forest-2 text-white px-[18px] flex items-center justify-between font-bold text-base transition"
                  >
                    <span>চেকআউট করুন</span>
                    <span className="flex items-center gap-1.5">
                      {taka(subtotal + charge)} <ChevronRight size={18} />
                    </span>
                  </button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
      <OrderForm isOpen={isOrderFormOpen} onClose={() => setIsOrderFormOpen(false)} />
    </>
  );
}
