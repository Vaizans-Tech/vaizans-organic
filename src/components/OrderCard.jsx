"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Package,
  User,
  Phone,
  MapPin,
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  Truck,
  RefreshCw,
  Eye,
} from "lucide-react";
import OrderStatusUpdate from "./OrderStatusUpdate";
import DeleteOrder from "./DeleteOrder";
import OrderWhatsappButton from "./OrderWhatsappButton";

export default function OrderCard({
  order,
  index = 0,
  variant = "grid", // "grid" or "list"
  showStatusUpdate = false,
  onViewDetails,
  onUpdate,
}) {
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

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <Clock size={16} />;
      case "confirmed":
        return <CheckCircle size={16} />;
      case "processing":
        return <RefreshCw size={16} />;
      case "shipped":
        return <Truck size={16} />;
      case "delivered":
        return <CheckCircle size={16} />;
      case "cancelled":
        return <XCircle size={16} />;
      default:
        return <Package size={16} />;
    }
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

  // Grid variant (for all-orders and completed pages)
  if (variant === "grid") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition"
      >
        {/* Order Header */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-bold text-gray-900">
              {order.orderNumber}
            </h3>
            <span
              className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 border-2 ${getStatusColor(
                order.status,
              )}`}
            >
              {getStatusIcon(order.status)}
              {getStatusText(order.status)}
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Calendar size={16} />
              {new Date(order.orderDate).toLocaleDateString("bn-BD", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
            <div className="flex items-center gap-1">
              <Package size={16} />
              {order.totalItems} Items
            </div>
          </div>
        </div>

        {/* Order Content */}
        <div className="p-6">
          {/* Customer Info */}
          <div className="mb-4 pb-4 border-b border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <User size={18} className="text-green-600" />
              <h4 className="font-semibold text-gray-900">Customer</h4>
            </div>
            <p className="text-gray-700 font-medium">
              {order.customerInfo.fullName}
            </p>
            {/* <div className="flex items-center gap-1 text-gray-600 text-sm mt-1">
              <Phone size={14} />
              {order.customerInfo.phone}
            </div> */}
          </div>

          {/* Address */}
          {/* <div className="mb-4 pb-4 border-b border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <MapPin size={18} className="text-green-600" />
              <h4 className="font-semibold text-gray-900">Address</h4>
            </div>
            <p className="text-gray-700 text-sm">
              {order.customerInfo.address}
            </p>
            <p className="text-gray-600 text-sm">
              {order.customerInfo.city}, {order.customerInfo.district}
            </p>
          </div> */}
          {/* Order Items Summary */}
          <div className="mb-4">
            <h4 className="font-semibold text-gray-900 mb-3">Products</h4>
            <div className="space-y-3">
              {order.items.slice(0, 2).map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 bg-gray-50 rounded-lg p-3 border border-gray-200"
                >
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-white flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">
                      {item.name}
                    </p>
                    {/* <p className="text-xs text-gray-600">{item.variant}</p> */}
                    {/* <p className="text-xs text-gray-600 mt-1">
                      Qty: {item.quantity} × ৳
                      {item.price.toLocaleString("en-BD")}
                    </p> */}
                  </div>
                  {/* <p className="text-sm font-bold text-green-600">
                    ৳{item.total.toLocaleString("en-BD")}
                  </p> */}
                </div>
              ))}
              {/* {order.items.length > 2 && (
                <p className="text-sm text-gray-500 text-center py-2 bg-gray-50 rounded-lg">
                  +{order.items.length - 2} More Items
                </p>
              )} */}
            </div>
          </div>

          {/* Total */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <span className="text-lg font-bold text-gray-900">Total:</span>
            <span className="text-2xl font-bold text-green-600">
              ৳ {order.totalAmount.toLocaleString("en-BD")}
            </span>
          </div>

          {/* Actions */}
          <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200">
            <button
              onClick={() => onViewDetails && onViewDetails(order)}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition"
            >
              <Eye size={18} />
              Details
            </button>
            <OrderWhatsappButton order={order} compact />
            {showStatusUpdate && (
              <OrderStatusUpdate order={order} onUpdate={onUpdate} />
            )}
            <DeleteOrder order={order} onUpdate={onUpdate} variant="icon" />
          </div>
        </div>
      </motion.div>
    );
  }

  // List variant (for ongoing page)
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition"
    >
      <div className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-xl font-bold text-gray-900">
                {order.orderNumber}
              </h3>
              <span
                className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 border-2 ${getStatusColor(
                  order.status,
                )}`}
              >
                {getStatusIcon(order.status)}
                {getStatusText(order.status)}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 text-gray-600 mb-1">
                  <User size={16} />
                  <span className="text-sm font-semibold">Customer</span>
                </div>
                <p className="text-gray-900 font-medium">
                  {order.customerInfo.fullName}
                </p>
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  <Phone size={14} />
                  {order.customerInfo.phone}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-gray-600 mb-1">
                  <MapPin size={16} />
                  <span className="text-sm font-semibold">Address</span>
                </div>
                <p className="text-sm text-gray-700">
                  {order.customerInfo.address}
                </p>
                <p className="text-sm text-gray-600">
                  {order.customerInfo.city}, {order.customerInfo.district}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Calendar size={16} />
                {new Date(order.orderDate).toLocaleDateString("bn-BD")}
              </div>
              <div className="flex items-center gap-1">
                <Package size={16} />
                {order.totalItems} Items
              </div>
            </div>
          </div>
          <div className="lg:text-right">
            <p className="text-2xl font-bold text-green-600 mb-2">
              ৳ {order.totalAmount.toLocaleString("en-BD")}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => onViewDetails && onViewDetails(order)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition flex items-center gap-2"
              >
                <Eye size={18} />
                Details
              </button>
              <OrderWhatsappButton order={order} compact />
              {showStatusUpdate && (
                <OrderStatusUpdate order={order} onUpdate={onUpdate} />
              )}
              <DeleteOrder order={order} onUpdate={onUpdate} variant="icon" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
