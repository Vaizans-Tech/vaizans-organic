"use client";

import { useEffect, useState } from "react";
import { Check, PackageSearch, X } from "lucide-react";

const steps = [
  { key: "pending", label: "অর্ডার গ্রহণ" },
  { key: "confirmed", label: "কনফার্মড" },
  { key: "processing", label: "প্যাকিং চলছে" },
  { key: "shipped", label: "পাঠানো হয়েছে" },
  { key: "delivered", label: "ডেলিভারি সম্পন্ন" },
];

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const lookup = async (orderNo, phoneNo) => {
    setLoading(true);
    setError("");
    setOrder(null);
    try {
      const params = new URLSearchParams({ orderNumber: orderNo, phone: phoneNo });
      const res = await fetch(`/api/orders/track?${params}`);
      const data = await res.json();
      if (data.success) setOrder(data.order);
      else setError(data.error || "অর্ডার পাওয়া যায়নি");
    } catch {
      setError("নেটওয়ার্ক সমস্যা, আবার চেষ্টা করুন");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    lookup(orderNumber, phone);
  };

  // Coming from the home page form: fill in and look up straight away
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const o = q.get("orderNumber") || "";
    const p = q.get("phone") || "";
    if (o && p) {
      setOrderNumber(o);
      setPhone(p);
      lookup(o, p);
    }
  }, []);

  const currentStep = order ? steps.findIndex((s) => s.key === order.status) : -1;

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white pt-28 md:pt-36 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <PackageSearch className="mx-auto text-green-800 mb-3" size={44} />
          <h1 className="text-3xl md:text-4xl font-bold text-green-900 mb-2">
            আপনার অর্ডার কোথায়?
          </h1>
          <p className="text-gray-600">
            অর্ডার নম্বর আর অর্ডারের সময় দেওয়া মোবাইল নম্বর দিন
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm border border-green-100 p-5 md:p-6 space-y-4"
        >
          <label className="block">
            <span className="text-sm font-medium text-gray-700">অর্ডার নম্বর</span>
            <input
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="ORD-XXXXXXX-XXXX"
              className="mt-1 w-full h-12 rounded-xl border border-gray-300 px-4 text-black focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-gray-700">মোবাইল নম্বর</span>
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01XXXXXXXXX"
              className="mt-1 w-full h-12 rounded-xl border border-gray-300 px-4 text-black focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </label>
          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-xl bg-green-800 hover:bg-green-700 disabled:opacity-60 text-white font-semibold transition"
          >
            {loading ? "খোঁজা হচ্ছে…" : "ট্র্যাক করুন"}
          </button>
          {error && <p className="text-red-600 text-sm text-center">{error}</p>}
        </form>

        {order && (
          <div className="mt-8 bg-white rounded-2xl shadow-sm border border-green-100 p-5 md:p-6">
            <div className="flex flex-wrap justify-between gap-2 mb-6">
              <div>
                <p className="text-sm text-gray-500">অর্ডার নম্বর</p>
                <p className="font-bold text-green-900">{order.orderNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">মোট</p>
                <p className="font-bold text-green-900">
                  ৳{order.totalAmount.toLocaleString("en-BD")}
                </p>
              </div>
            </div>

            {order.status === "cancelled" ? (
              <div className="flex items-center gap-3 bg-red-50 text-red-700 rounded-xl p-4 mb-6">
                <X size={22} /> এই অর্ডারটি বাতিল করা হয়েছে
              </div>
            ) : (
              <ol className="mb-6 space-y-3">
                {steps.map((step, i) => {
                  const done = i <= currentStep;
                  return (
                    <li key={step.key} className="flex items-center gap-3">
                      <span
                        className={`w-8 h-8 flex-none rounded-full flex items-center justify-center text-sm font-bold ${
                          done ? "bg-green-700 text-white" : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        {done ? <Check size={16} /> : i + 1}
                      </span>
                      <span
                        className={
                          i === currentStep
                            ? "font-bold text-green-900"
                            : done
                            ? "text-green-800"
                            : "text-gray-400"
                        }
                      >
                        {step.label}
                      </span>
                    </li>
                  );
                })}
              </ol>
            )}

            <div className="border-t border-gray-100 pt-4 space-y-2">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm text-gray-700">
                  <span>
                    {item.name} ({item.variant}) × {item.quantity}
                  </span>
                  <span>৳{item.total.toLocaleString("en-BD")}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
