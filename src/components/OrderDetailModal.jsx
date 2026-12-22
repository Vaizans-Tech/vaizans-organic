"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  User,
  Phone,
  Mail,
  MapPin,
  Package,
  Calendar,
  DollarSign,
  FileText,
} from "lucide-react";
import Image from "next/image";
import OrderStatusUpdate from "./OrderStatusUpdate";
import DeleteOrder from "./DeleteOrder";
import OrderWhatsappButton from "./OrderWhatsappButton";

export default function OrderDetailModal({
  order,
  isOpen = true,
  onClose,
  onUpdate,
}) {
  if (!order) return null;

  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
      confirmed: "bg-blue-100 text-blue-800 border-blue-300",
      processing: "bg-purple-100 text-purple-800 border-purple-300",
      shipped: "bg-indigo-100 text-indigo-800 border-indigo-300",
      delivered: "bg-green-100 text-green-800 border-green-300",
      cancelled: "bg-red-100 text-red-800 border-red-300",
    };
    return colors[status] || "bg-gray-100 text-gray-800 border-gray-300";
  };

  const getStatusText = (status) => {
    const texts = {
      pending: "Pending",
      confirmed: "Confirmed",
      processing: "Processing",
      shipped: "Shipped",
      delivered: "Delivered",
      cancelled: "Cancelled",
    };
    return texts[status] || status;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
              style={{
                scrollbarWidth: "none" /* Firefox */,
                msOverflowStyle: "none" /* IE and Edge */,
              }}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-6 flex items-center justify-between sticky top-0 z-10">
                <div>
                  <h2 className="text-2xl font-bold">{order.orderNumber}</h2>
                  <p className="text-green-100 text-sm mt-1">
                    {new Date(order.orderDate).toLocaleDateString("bn-BD", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/20 rounded-full transition"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Status Badge */}
                <div className="flex items-center justify-between">
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold border-2 ${getStatusColor(
                      order.status,
                    )}`}
                  >
                    {getStatusText(order.status)}
                  </span>
                  {onUpdate && (
                    <div className="flex gap-2">
                      {order.status !== "cancelled" && (
                        <OrderStatusUpdate order={order} onUpdate={onUpdate} />
                      )}
                      <DeleteOrder order={order} onUpdate={onUpdate} />
                    </div>
                  )}
                </div>

                {/* Customer Information */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <User size={24} className="text-green-600" />
                    Customer Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Full Name</p>
                      <p className="font-semibold text-gray-900">
                        {order.customerInfo.fullName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1 flex items-center gap-1">
                        <Phone size={14} />
                        Phone Number
                      </p>
                      <p className="font-semibold text-gray-900">
                        {order.customerInfo.phone}
                      </p>
                      <div className="mt-2 flex">
                        <OrderWhatsappButton order={order} />
                      </div>
                    </div>
                    {order.customerInfo.email && (
                      <div>
                        <p className="text-sm text-gray-600 mb-1 flex items-center gap-1">
                          <Mail size={14} />
                          Email
                        </p>
                        <p className="font-semibold text-gray-900">
                          {order.customerInfo.email}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <MapPin size={24} className="text-green-600" />
                    Delivery Address
                  </h3>
                  <div className="space-y-2">
                    <p className="text-gray-900 font-medium">
                      {order.customerInfo.address}
                    </p>
                    <p className="text-gray-700">
                      {order.customerInfo.city}, {order.customerInfo.district}
                    </p>
                    {order.customerInfo.postalCode && (
                      <p className="text-gray-600 text-sm">
                        Postal Code: {order.customerInfo.postalCode}
                      </p>
                    )}
                    {order.customerInfo.deliveryInstructions && (
                      <div className="mt-4 pt-4 border-t border-gray-300">
                        <p className="text-sm text-gray-600 flex items-start gap-2">
                          <FileText size={16} className="mt-0.5" />
                          <span>
                            <span className="font-semibold">
                              Special Instructions:
                            </span>{" "}
                            {order.customerInfo.deliveryInstructions}
                          </span>
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Order Items */}
                <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Package size={24} className="text-green-600" />
                    Ordered Products ({order.totalItems} Items)
                  </h3>
                  <div className="space-y-4">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200"
                      >
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-white flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 mb-1">
                            {item.name}
                          </h4>
                          <p className="text-sm text-gray-600 mb-2">
                            {item.variant}
                          </p>
                          <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-600">
                              Quantity: {item.quantity} × ৳{" "}
                              {item.price.toLocaleString("en-BD")}
                            </p>
                            <p className="font-bold text-green-600">
                              ৳ {item.total.toLocaleString("en-BD")}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Summary */}
                <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-6 border-2 border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-semibold text-gray-700">
                      Total Items:
                    </span>
                    <span className="text-lg font-bold text-gray-900">
                      {order.totalItems}
                    </span>
                  </div>
                  {/* Older orders were stored without a delivery charge */}
                  {order.deliveryCharge > 0 && (
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-lg font-semibold text-gray-700">
                        Delivery Charge (included):
                      </span>
                      <span className="text-lg font-bold text-gray-900">
                        ৳ {order.deliveryCharge.toLocaleString("en-BD")}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-4 border-t-2 border-green-300">
                    <span className="text-2xl font-bold text-gray-900">
                      Total Amount:
                    </span>
                    <span className="text-3xl font-bold text-green-600">
                      ৳ {order.totalAmount.toLocaleString("en-BD")}
                    </span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-green-300">
                    <p className="text-sm text-gray-600">
                      💰 Payment: Cash on Delivery
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
