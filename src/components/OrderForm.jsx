"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  User,
  Phone,
  Mail,
  MapPin,
  FileText,
  Check,
  ChevronDown,
  ShoppingBag,
  Loader2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";
import { searchCities, searchDistricts } from "@/data/bdLocations";
import { deliveryCharge, taka, zoneForDistrict } from "@/lib/delivery";

export default function OrderForm({ isOpen, onClose }) {
  const {
    cartItems,
    getTotalPrice,
    getTotalItems,
    clearCart,
    deliveryZone,
    setDeliveryZone,
  } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    district: "",
    postalCode: "",
    deliveryInstructions: "",
  });

  const [errors, setErrors] = useState({});

  // The server charges by district; until one is chosen use the cart's choice
  const subtotal = getTotalPrice();
  const zone = formData.district ? zoneForDistrict(formData.district) : deliveryZone;
  const charge = deliveryCharge(subtotal, zone);
  const [showCitySuggestions, setShowCitySuggestions] = useState(false);
  const [showDistrictSuggestions, setShowDistrictSuggestions] = useState(false);
  const [citySuggestions, setCitySuggestions] = useState([]);
  const [districtSuggestions, setDistrictSuggestions] = useState([]);

  const cityInputRef = useRef(null);
  const districtInputRef = useRef(null);
  const citySuggestionsRef = useRef(null);
  const districtSuggestionsRef = useRef(null);

  // Handle clicks outside to close suggestions
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        cityInputRef.current &&
        !cityInputRef.current.contains(event.target) &&
        citySuggestionsRef.current &&
        !citySuggestionsRef.current.contains(event.target)
      ) {
        setShowCitySuggestions(false);
      }
      if (
        districtInputRef.current &&
        !districtInputRef.current.contains(event.target) &&
        districtSuggestionsRef.current &&
        !districtSuggestionsRef.current.contains(event.target)
      ) {
        setShowDistrictSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }

    // Handle city input - show suggestions
    if (name === "city") {
      const suggestions = searchCities(value);
      setCitySuggestions(suggestions);
      setShowCitySuggestions(true);
      // Clear district when city changes
      setFormData((prev) => ({
        ...prev,
        district: "",
      }));
    }

    // Handle district input - show suggestions based on selected city
    if (name === "district") {
      const suggestions = searchDistricts(value, formData.city);
      setDistrictSuggestions(suggestions);
      setShowDistrictSuggestions(true);
    }
  };

  const handleCitySelect = (city) => {
    setFormData((prev) => ({
      ...prev,
      city: city,
      district: "", // Clear district when city is selected
    }));
    setShowCitySuggestions(false);
    // Clear city error
    if (errors.city) {
      setErrors((prev) => ({
        ...prev,
        city: "",
      }));
    }
  };

  const handleDistrictSelect = (district) => {
    setFormData((prev) => ({
      ...prev,
      district: district,
    }));
    // Keep the cart's delivery area in step with the chosen district
    setDeliveryZone(zoneForDistrict(district));
    setShowDistrictSuggestions(false);
    // Clear district error
    if (errors.district) {
      setErrors((prev) => ({
        ...prev,
        district: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "নাম আবশ্যক";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "ফোন নম্বর আবশ্যক";
    } else if (!/^[0-9]{10,11}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "সঠিক ফোন নম্বর দিন";
    }
    if (!formData.address.trim()) {
      newErrors.address = "ঠিকানা আবশ্যক";
    }
    if (!formData.city.trim()) {
      newErrors.city = "শহর আবশ্যক";
    }
    if (!formData.district.trim()) {
      newErrors.district = "জেলা আবশ্যক";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (cartItems.length === 0) {
      toast.error("আপনার কার্ট খালি", {
        icon: "🛒",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Map cart items to order items format
      const orderItems = cartItems.map((item) => {
        // Support both _id (API) and id (static) for productId
        const productId = item.productId || item.id || 0;

        return {
          productId:
            typeof productId === "string"
              ? parseInt(productId) || 0
              : productId,
          name: item.name || "Unknown Product",
          variant: item.variant || "",
          quantity: item.quantity || 1,
          price: item.price || 0,
          total: (item.price || 0) * (item.quantity || 1),
          image: item.image || "",
        };
      });

      const orderData = {
        customerInfo: {
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email || "",
          address: formData.address,
          city: formData.city,
          district: formData.district,
          postalCode: formData.postalCode || "",
          deliveryInstructions: formData.deliveryInstructions || "",
        },
        items: orderItems,
        totalAmount: subtotal + charge,
        totalItems: getTotalItems(),
        paymentMethod: "cash_on_delivery",
      };

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setOrderNumber(data.order.orderNumber);
        setShowConfirmation(true);
        clearCart();
        toast.success("অর্ডার সফল হয়েছে!", {
          icon: "✅",
        });
        // Reset form
        setFormData({
          fullName: "",
          phone: "",
          email: "",
          address: "",
          city: "",
          district: "",
          postalCode: "",
          deliveryInstructions: "",
        });
      } else {
        console.error("Order creation error:", data);
        toast.error(`অর্ডার করা যায়নি: ${data.error || "আবার চেষ্টা করুন"}`, {
          icon: "❌",
        });
      }
    } catch (error) {
      console.error("Error submitting order:", error);
      toast.error(
        "অর্ডার করা যায়নি, ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন",
        {
          icon: "❌",
        },
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
      setShowConfirmation(false);
      setOrderNumber("");
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
            />

            {/* Order Form Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4"
            >
              <div className="bg-white rounded-none sm:rounded-2xl shadow-2xl w-full h-full sm:h-auto sm:max-w-2xl sm:max-h-[90vh] overflow-y-auto flex flex-col">
                {/* Header */}
                <div className="bg-forest text-white p-4 sm:p-6 flex items-center justify-between sticky top-0 z-10">
                  <h2 className="text-xl sm:text-2xl font-bold">অর্ডার ফর্ম</h2>
                  <button
                    onClick={handleClose}
                    disabled={isSubmitting}
                    className="p-2 hover:bg-white/20 rounded-full transition disabled:opacity-50 active:scale-95 touch-manipulation"
                    aria-label="Close"
                  >
                    <X size={20} className="sm:w-6 sm:h-6" />
                  </button>
                </div>

                {/* Form */}
                <form
                  onSubmit={handleSubmit}
                  className="p-4 sm:p-6 space-y-4 sm:space-y-6 flex-1"
                >
                  {/* Customer Information */}
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
                      <User size={18} className="sm:w-5 sm:h-5" />
                      গ্রাহকের তথ্য
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                      {/* Full Name */}
                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
                          পুরো নাম <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-2 text-gray-900 placeholder:text-gray-400 ${
                            errors.fullName
                              ? "border-red-500"
                              : "border-gray-300"
                          }`}
                          placeholder="আপনার পুরো নাম"
                          disabled={isSubmitting}
                        />
                        {errors.fullName && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
                          ফোন নম্বর <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-2 text-gray-900 placeholder:text-gray-400 ${
                            errors.phone ? "border-red-500" : "border-gray-300"
                          }`}
                          placeholder="01XXXXXXXXX"
                          disabled={isSubmitting}
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
                          ইমেইল (ঐচ্ছিক)
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-2 text-gray-900 placeholder:text-gray-400"
                          placeholder="example@email.com"
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Address Information */}
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
                      <MapPin size={18} className="sm:w-5 sm:h-5" />
                      ডেলিভারি ঠিকানা
                    </h3>
                    <div className="space-y-3 sm:space-y-4">
                      {/* Full Address */}
                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
                          সম্পূর্ণ ঠিকানা{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          rows={3}
                          className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-2 text-gray-900 placeholder:text-gray-400 ${
                            errors.address
                              ? "border-red-500"
                              : "border-gray-300"
                          }`}
                          placeholder="বাড়ি নম্বর, রোড, এলাকা"
                          disabled={isSubmitting}
                        />
                        {errors.address && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.address}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
                        {/* City */}
                        <div className="relative" ref={cityInputRef}>
                          <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
                            শহর <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type="text"
                              name="city"
                              value={formData.city}
                              onChange={handleChange}
                              onFocus={() => {
                                const suggestions = searchCities(formData.city);
                                setCitySuggestions(suggestions);
                                setShowCitySuggestions(true);
                              }}
                              className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-2 text-gray-900 placeholder:text-gray-400 ${
                                errors.city
                                  ? "border-red-500"
                                  : "border-gray-300"
                              }`}
                              placeholder="শহর নির্বাচন করুন"
                              disabled={isSubmitting}
                              autoComplete="off"
                            />
                            <ChevronDown
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                              size={16}
                            />
                          </div>
                          {errors.city && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.city}
                            </p>
                          )}
                          {/* City Suggestions Dropdown */}
                          {showCitySuggestions &&
                            citySuggestions.length > 0 && (
                              <div
                                ref={citySuggestionsRef}
                                className="absolute z-50 w-full mt-1 bg-white border-2 border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto"
                              >
                                {citySuggestions.map((city) => (
                                  <div
                                    key={city}
                                    onClick={() => handleCitySelect(city)}
                                    className="px-3 sm:px-4 py-2 sm:py-2.5 hover:bg-leaf cursor-pointer text-sm sm:text-base text-gray-900 transition"
                                  >
                                    {city}
                                  </div>
                                ))}
                              </div>
                            )}
                        </div>

                        {/* District */}
                        <div className="relative" ref={districtInputRef}>
                          <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
                            জেলা <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type="text"
                              name="district"
                              value={formData.district}
                              onChange={handleChange}
                              onFocus={() => {
                                const suggestions = searchDistricts(
                                  formData.district,
                                  formData.city,
                                );
                                setDistrictSuggestions(suggestions);
                                setShowDistrictSuggestions(true);
                              }}
                              className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-2 text-gray-900 placeholder:text-gray-400 ${
                                errors.district
                                  ? "border-red-500"
                                  : "border-gray-300"
                              }`}
                              placeholder={
                                formData.city
                                  ? "জেলা নির্বাচন করুন"
                                  : "প্রথমে শহর নির্বাচন করুন"
                              }
                              disabled={isSubmitting || !formData.city}
                              autoComplete="off"
                            />
                            <ChevronDown
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                              size={16}
                            />
                          </div>
                          {errors.district && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.district}
                            </p>
                          )}
                          {/* District Suggestions Dropdown */}
                          {showDistrictSuggestions &&
                            districtSuggestions.length > 0 && (
                              <div
                                ref={districtSuggestionsRef}
                                className="absolute z-50 w-full mt-1 bg-white border-2 border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto"
                              >
                                {districtSuggestions.map((district) => (
                                  <div
                                    key={district}
                                    onClick={() =>
                                      handleDistrictSelect(district)
                                    }
                                    className="px-3 sm:px-4 py-2 sm:py-2.5 hover:bg-leaf cursor-pointer text-sm sm:text-base text-gray-900 transition"
                                  >
                                    {district}
                                  </div>
                                ))}
                              </div>
                            )}
                        </div>

                        {/* Postal Code */}
                        <div>
                          <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
                            পোস্টাল কোড (ঐচ্ছিক)
                          </label>
                          <input
                            type="text"
                            name="postalCode"
                            value={formData.postalCode}
                            onChange={handleChange}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-2 text-gray-900 placeholder:text-gray-400"
                            placeholder="1200"
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>

                      {/* Delivery Instructions */}
                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2 flex items-center gap-2">
                          <FileText size={14} className="sm:w-4 sm:h-4" />
                          ডেলিভারি নির্দেশনা (ঐচ্ছিক)
                        </label>
                        <textarea
                          name="deliveryInstructions"
                          value={formData.deliveryInstructions}
                          onChange={handleChange}
                          rows={2}
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-2 text-gray-900 placeholder:text-gray-400"
                          placeholder="বিশেষ নির্দেশনা (যদি থাকে)"
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div className="bg-cream rounded-xl p-3 sm:p-4 border border-line">
                    <h3 className="text-sm sm:text-base font-bold text-forest mb-2 sm:mb-3">
                      অর্ডার সারাংশ
                    </h3>
                    <div className="space-y-2 text-sm text-ink">
                      <div className="flex justify-between">
                        <span>পণ্য ({getTotalItems()}টি):</span>
                        <span className="font-semibold">{taka(subtotal)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>
                          ডেলিভারি চার্জ ({zone === "inside" ? "ঢাকার ভেতরে" : "ঢাকার বাইরে"}):
                        </span>
                        <span className="font-semibold">{charge === 0 ? "ফ্রি" : taka(charge)}</span>
                      </div>
                      {!formData.district && (
                        <p className="text-xs text-muted">
                          জেলা বেছে নিলে ডেলিভারি চার্জ ঠিক হবে
                        </p>
                      )}
                      <div className="flex justify-between pt-2 border-t border-line text-base sm:text-lg font-bold text-forest">
                        <span>সর্বমোট:</span>
                        <span>{taka(subtotal + charge)}</span>
                      </div>
                      <p className="text-xs text-muted">পেমেন্ট: ক্যাশ অন ডেলিভারি</p>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-forest hover:bg-forest-2 disabled:bg-gray-400 text-white font-bold w-full h-12 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl disabled:cursor-not-allowed active:scale-95 text-sm sm:text-base touch-manipulation"
                  >
                    {isSubmitting
                      ? "অর্ডার জমা দেওয়া হচ্ছে..."
                      : "অর্ডার নিশ্চিত করুন"}
                  </button>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Order Confirmation Modal */}
      <AnimatePresence>
        {showConfirmation && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            >
              <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8 text-center">
                <div className="bg-leaf rounded-full w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4">
                  <Check size={32} className="sm:w-10 sm:h-10 text-forest" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                  অর্ডার সফল হয়েছে!
                </h2>
                <p className="text-sm sm:text-base text-gray-600 mb-4">
                  আপনার অর্ডার সফলভাবে জমা দেওয়া হয়েছে
                </p>
                <div className="bg-leaf rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
                  <p className="text-xs sm:text-sm text-gray-600 mb-1">
                    অর্ডার নম্বর
                  </p>
                  <p className="text-lg sm:text-xl font-bold text-forest break-all">
                    {orderNumber}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    নম্বরটি সেভ করে রাখুন — এটা আর মোবাইল নম্বর দিয়ে{" "}
                    <a href="/track-order" className="text-forest underline font-medium">
                      অর্ডার ট্র্যাক
                    </a>{" "}
                    করতে পারবেন
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">
                  আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব ডেলিভারির জন্য
                </p>
                <button
                  onClick={() => {
                    setShowConfirmation(false);
                    handleClose();
                  }}
                  className="w-full bg-forest hover:bg-forest-2 text-white font-bold py-3 sm:py-3.5 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 text-sm sm:text-base touch-manipulation"
                >
                  ঠিক আছে
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
