"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, X, AlertTriangle } from "lucide-react";
import toast from "react-hot-toast";

export default function DeleteOrder({ order, onUpdate, variant = "button" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Only show for cancelled orders
  if (order.status !== "cancelled") {
    return null;
  }

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/orders/${order._id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(`Order ${order.orderNumber} has been permanently deleted`, {
          icon: "🗑️",
        });
        if (onUpdate) {
          onUpdate();
        }
        setIsOpen(false);
      } else {
        toast.error(`Failed to delete order: ${data.error}`, {
          icon: "⚠️",
        });
      }
    } catch (error) {
      console.error("Error deleting order:", error);
      toast.error("Failed to delete order. Please try again.", {
        icon: "⚠️",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  // Icon variant - just shows an icon button
  if (variant === "icon") {
    return (
      <>
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
          title="Delete Order"
        >
          <Trash2 size={20} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <>
              <div
                className="fixed inset-0 bg-black/50 z-40"
                onClick={() => !isDeleting && setIsOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
              >
                <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-red-100 rounded-full">
                      <AlertTriangle className="text-red-600" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      Delete Order
                    </h3>
                  </div>

                  <p className="text-gray-600 mb-2">
                    Are you sure you want to permanently delete order{" "}
                    <span className="font-semibold text-gray-900">
                      {order.orderNumber}
                    </span>
                    ?
                  </p>
                  <p className="text-sm text-red-600 font-semibold mb-6">
                    ⚠️ This action cannot be undone!
                  </p>

                  <div className="flex gap-3">
                    <button
                      onClick={handleDelete}
                      disabled={isDeleting}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition"
                    >
                      {isDeleting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          Deleting...
                        </>
                      ) : (
                        <>
                          <Trash2 size={18} />
                          Delete Permanently
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => setIsOpen(false)}
                      disabled={isDeleting}
                      className="px-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-semibold transition disabled:opacity-50 flex items-center gap-2"
                    >
                      <X size={18} />
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </>
    );
  }

  // Button variant - shows a full button
  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition flex items-center gap-2"
      >
        <Trash2 size={18} />
        Delete Order
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => !isDeleting && setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-red-100 rounded-full">
                    <AlertTriangle className="text-red-600" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Delete Order
                  </h3>
                </div>

                <p className="text-gray-600 mb-2">
                  Are you sure you want to permanently delete order{" "}
                  <span className="font-semibold text-gray-900">
                    {order.orderNumber}
                  </span>
                  ?
                </p>
                <p className="text-sm text-red-600 font-semibold mb-6">
                  ⚠️ This action cannot be undone!
                </p>

                <div className="flex gap-3">
                  <button
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition"
                  >
                    {isDeleting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Deleting...
                      </>
                    ) : (
                      <>
                        <Trash2 size={18} />
                        Delete Permanently
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    disabled={isDeleting}
                    className="px-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-semibold transition disabled:opacity-50 flex items-center gap-2"
                  >
                    <X size={18} />
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}



