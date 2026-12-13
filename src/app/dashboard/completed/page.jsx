"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Package, DollarSign, TrendingUp } from "lucide-react";
import OrderDetailModal from "@/components/OrderDetailModal";
import OrderCard from "@/components/OrderCard";
import Loader from "@/components/Loader";
import SearchAndFilter from "@/components/SearchAndFilter";

export default function CompletedOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [allOrders, setAllOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    fetchCompletedOrders();
  }, []);

  useEffect(() => {
    filterAndSortOrders();
  }, [searchQuery, sortBy, allOrders]);

  const fetchCompletedOrders = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/orders?status=delivered");
      const data = await response.json();

      if (data.success) {
        setAllOrders(data.orders);
        setOrders(data.orders);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortOrders = () => {
    let filtered = [...allOrders];

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (order) =>
          order.orderNumber.toLowerCase().includes(query) ||
          order.customerInfo.fullName.toLowerCase().includes(query) ||
          order.customerInfo.phone.includes(query)
      );
    }

    // Sort orders
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.orderDate) - new Date(a.orderDate);
        case "oldest":
          return new Date(a.orderDate) - new Date(b.orderDate);
        case "amount-high":
          return b.totalAmount - a.totalAmount;
        case "amount-low":
          return a.totalAmount - b.totalAmount;
        case "name":
          return a.customerInfo.fullName.localeCompare(b.customerInfo.fullName);
        default:
          return 0;
      }
    });

    setOrders(filtered);
  };

  const stats = {
    total: orders.length,
    totalRevenue: orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0),
    totalItems: orders.reduce((sum, o) => sum + o.totalItems, 0),
    thisMonth: orders.filter((order) => {
      const orderDate = new Date(order.orderDate);
      const now = new Date();
      return (
        orderDate.getMonth() === now.getMonth() &&
        orderDate.getFullYear() === now.getFullYear()
      );
    }).length,
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="p-6 lg:p-8 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Completed Orders
        </h1>
        <p className="text-gray-600">Successfully delivered orders</p>
      </div>

      {/* Search and Sort */}
      <SearchAndFilter
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <CheckCircle size={32} className="opacity-80" />
            <span className="text-3xl font-bold">{stats.total}</span>
          </div>
          <p className="text-green-100 font-semibold">Total Completed</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <DollarSign size={32} className="opacity-80" />
            <span className="text-2xl font-bold">
              ৳{" "}
              {stats.totalRevenue >= 1000
                ? `${(stats.totalRevenue / 1000).toFixed(1)}K`
                : stats.totalRevenue.toLocaleString("en-BD")}
            </span>
          </div>
          <p className="text-blue-100 font-semibold">Total Revenue</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <Package size={32} className="opacity-80" />
            <span className="text-3xl font-bold">{stats.totalItems}</span>
          </div>
          <p className="text-purple-100 font-semibold">Total Items</p>
        </motion.div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-md border border-gray-200">
            <CheckCircle className="mx-auto text-gray-300 mb-4" size={64} />
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              No Completed Orders
            </h3>
            <p className="text-gray-500">No orders have been completed yet</p>
          </div>
        ) : (
          orders.map((order, index) => (
            <OrderCard
              key={order._id}
              order={order}
              index={index}
              variant="grid"
              showStatusUpdate={false}
              onViewDetails={(order) => {
                setSelectedOrder(order);
                setShowDetailModal(true);
              }}
            />
          ))
        )}
      </div>

      {/* Order Detail Modal */}
      {showDetailModal && selectedOrder && (
        <OrderDetailModal
          order={selectedOrder}
          isOpen={showDetailModal}
          onClose={() => {
            setShowDetailModal(false);
            setSelectedOrder(null);
          }}
        />
      )}
    </div>
  );
}
