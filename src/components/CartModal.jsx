"use client";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import OrderForm from "./OrderForm";

export default function CartModal() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice,
    isCartOpen,
    setIsCartOpen,
  } = useCart();
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);

  const handleDecrease = (item) => {
    updateQuantity(item.id, item.quantity - 1);
  };

  const handleIncrease = (item) => {
    updateQuantity(item.id, item.quantity + 1);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          />

          {/* Cart Modal */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full sm:max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-4 sm:p-6 flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <ShoppingBag size={20} className="sm:w-6 sm:h-6" />
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold">কার্ট</h2>
                  <p className="text-xs sm:text-sm text-green-100">
                    {getTotalItems()} টি পণ্য
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-white/20 rounded-full transition active:scale-95"
              >
                <X size={20} className="sm:w-6 sm:h-6" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center px-4">
                  <ShoppingBag
                    size={48}
                    className="sm:w-16 sm:h-16 text-gray-300 mb-4"
                  />
                  <h3 className="text-lg sm:text-xl font-bold text-gray-700 mb-2">
                    আপনার কার্ট খালি
                  </h3>
                  <p className="text-sm sm:text-base text-gray-500 mb-6">
                    কিছু পণ্য যোগ করুন কার্টে
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition active:scale-95 text-sm sm:text-base"
                  >
                    কেনাকাটা চালিয়ে যান
                  </button>
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-4">
                  {cartItems.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="bg-gray-50 rounded-xl p-3 sm:p-4 border border-gray-200"
                    >
                      <div className="flex gap-3 sm:gap-4">
                        {/* Product Image */}
                        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-white flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Product Details */}
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-1 line-clamp-2">
                            {item.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-gray-600 mb-1 sm:mb-2">
                            {item.variant}
                          </p>
                          <p className="text-base sm:text-lg font-bold text-green-600">
                            ৳ {item.total.toLocaleString("en-BD")}
                          </p>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition flex-shrink-0 active:scale-95"
                          aria-label="Remove item"
                        >
                          <Trash2
                            size={16}
                            className="sm:w-[18px] sm:h-[18px]"
                          />
                        </button>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-200">
                        <span className="text-xs sm:text-sm font-semibold text-gray-700">
                          পরিমাণ:
                        </span>
                        <div className="flex items-center border-2 border-gray-300 rounded-lg overflow-hidden">
                          <button
                            onClick={() => handleDecrease(item)}
                            className="px-3 py-2 sm:py-1.5 text-gray-600 hover:bg-gray-100 active:bg-gray-200 transition-colors touch-manipulation"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} className="sm:w-4 sm:h-4" />
                          </button>
                          <span className="px-3 sm:px-4 py-2 sm:py-1.5 font-bold text-gray-900 min-w-[2.5rem] sm:min-w-[3rem] text-center text-sm sm:text-base">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleIncrease(item)}
                            className="px-3 py-2 sm:py-1.5 text-gray-600 hover:bg-gray-100 active:bg-gray-200 transition-colors touch-manipulation"
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} className="sm:w-4 sm:h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-gray-200 bg-white p-4 sm:p-6 space-y-3 sm:space-y-4 safe-area-bottom">
                {/* Total */}
                <div className="flex items-center justify-between">
                  <span className="text-base sm:text-lg font-semibold text-gray-700">
                    মোট:
                  </span>
                  <span className="text-xl sm:text-2xl font-bold text-green-600">
                    ৳ {getTotalPrice().toLocaleString("en-BD")}
                  </span>
                </div>

                {/* Clear Cart Button */}
                <button
                  onClick={clearCart}
                  className="w-full py-2.5 sm:py-2 text-sm sm:text-base text-red-600 hover:bg-red-50 active:bg-red-100 rounded-lg font-semibold transition border-2 border-red-200 active:scale-95 touch-manipulation"
                >
                  কার্ট খালি করুন
                </button>

                {/* Checkout Button */}
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsOrderFormOpen(true);
                  }}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-3.5 sm:py-4 rounded-xl transition shadow-lg hover:shadow-xl active:scale-95 text-sm sm:text-base touch-manipulation"
                >
                  অর্ডার করুন
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
      {/* Order Form */}
      <OrderForm
        isOpen={isOrderFormOpen}
        onClose={() => setIsOrderFormOpen(false)}
      />
    </AnimatePresence>
  );
}
