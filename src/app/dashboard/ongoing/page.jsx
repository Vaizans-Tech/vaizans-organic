"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, Package } from "lucide-react";
import OrderDetailModal from "@/components/OrderDetailModal";
import OrderCard from "@/components/OrderCard";
import SearchAndFilter from "@/components/SearchAndFilter";
import Loader from "@/components/Loader";

export default function OngoingOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [allOrders, setAllOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    fetchOngoingOrders();
  }, [selectedStatus]);

  useEffect(() => {
    filterAndSortOrders();
  }, [searchQuery, sortBy, allOrders, selectedStatus]);

  const fetchOngoingOrders = async () => {
    try {
      setLoading(true);
      const ongoingStatuses = ["pending", "confirmed", "processing", "shipped"];

      if (selectedStatus === "all") {
        // Fetch all ongoing orders
        const allOrders = [];
        for (const status of ongoingStatuses) {
          const response = await fetch(`/api/orders?status=${status}`);
          const data = await response.json();
          if (data.success) {
            allOrders.push(...data.orders);
          }
        }
        setAllOrders(allOrders);
        setOrders(allOrders);
      } else {
        const response = await fetch(`/api/orders?status=${selectedStatus}`);
        const data = await response.json();
        if (data.success) {
          setAllOrders(data.orders);
          setOrders(data.orders);
        }
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
      confirmed: "bg-blue-100 text-blue-800 border-blue-300",
      processing: "bg-purple-100 text-purple-800 border-purple-300",
      shipped: "bg-indigo-100 text-indigo-800 border-indigo-300",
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
    };
    return texts[status] || status;
  };

  const handleOrderUpdate = () => {
    fetchOngoingOrders();
    setShowDetailModal(false);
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
    pending: orders.filter((o) => o.status === "pending").length,
    confirmed: orders.filter((o) => o.status === "confirmed").length,
    processing: orders.filter((o) => o.status === "processing").length,
    shipped: orders.filter((o) => o.status === "shipped").length,
    total: orders.length,
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="p-6 lg:p-8 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Ongoing Orders
        </h1>
        <p className="text-gray-600">View and update active orders</p>
      </div>

      {/* Search and Sort */}
      <SearchAndFilter
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm mb-1">Pending</p>
              <p className="text-2xl font-bold">{stats.pending}</p>
            </div>
            <Clock size={32} className="opacity-80" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm mb-1">Confirmed</p>
              <p className="text-2xl font-bold">{stats.confirmed}</p>
            </div>
            <CheckCircle size={32} className="opacity-80" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm mb-1">Processing</p>
              <p className="text-2xl font-bold">{stats.processing}</p>
            </div>
            <RefreshCw size={32} className="opacity-80" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-indigo-100 text-sm mb-1">Shipped</p>
              <p className="text-2xl font-bold">{stats.shipped}</p>
            </div>
            <Truck size={32} className="opacity-80" />
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-2 mb-6">
        <div className="flex flex-wrap gap-2">
          {[
            { value: "all", label: "All" },
            { value: "pending", label: "Pending" },
            { value: "confirmed", label: "Confirmed" },
            { value: "processing", label: "Processing" },
            { value: "shipped", label: "Shipped" },
          ].map((status) => (
            <button
              key={status.value}
              onClick={() => setSelectedStatus(status.value)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                selectedStatus === status.value
                  ? "bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {status.label}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-md border border-gray-200">
            <Clock className="mx-auto text-gray-300 mb-4" size={64} />
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              No Ongoing Orders
            </h3>
            <p className="text-gray-500">All orders have been completed</p>
          </div>
        ) : (
          orders.map((order, index) => (
            <OrderCard
              key={order._id}
              order={order}
              index={index}
              variant="list"
              showStatusUpdate={true}
              onViewDetails={(order) => {
                setSelectedOrder(order);
                setShowDetailModal(true);
              }}
              onUpdate={handleOrderUpdate}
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
          onUpdate={handleOrderUpdate}
        />
      )}
    </div>
  );
}
