"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Package } from "lucide-react";
import OrderDetailModal from "@/components/OrderDetailModal";
import OrderCard from "@/components/OrderCard";
import Loader from "@/components/Loader";
import SearchAndFilter from "@/components/SearchAndFilter";

function AllOrdersContent() {
  const searchParams = useSearchParams();
  const [orders, setOrders] = useState([]);
  const [allOrders, setAllOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest"); // newest, oldest, amount-high, amount-low, name

  useEffect(() => {
    // Get status from URL query parameter
    const statusParam = searchParams?.get("status");
    if (statusParam) {
      setSelectedStatus(statusParam);
    } else {
      setSelectedStatus("all");
    }
  }, [searchParams]);

  useEffect(() => {
    fetchOrders();
  }, [selectedStatus]);

  useEffect(() => {
    filterAndSortOrders();
  }, [searchQuery, sortBy, allOrders, selectedStatus]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const url =
        selectedStatus === "all"
          ? "/api/orders"
          : `/api/orders?status=${selectedStatus}`;

      const response = await fetch(url);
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

  const getPageTitle = () => {
    if (selectedStatus === "all") {
      return "All Orders";
    }
    return `${getStatusText(selectedStatus)} Orders`;
  };

  const getPageDescription = () => {
    if (selectedStatus === "all") {
      return "View and manage all orders";
    }
    return `View and manage ${getStatusText(
      selectedStatus,
    ).toLowerCase()} orders`;
  };

  const handleOrderUpdate = () => {
    fetchOrders();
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
          order.customerInfo.phone.includes(query),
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

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="p-6 lg:p-8 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          {getPageTitle()}
        </h1>
        <p className="text-gray-600">{getPageDescription()}</p>
      </div>

      {/* Search and Sort */}
      <SearchAndFilter
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {/* Orders Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {orders.length === 0 ? (
          <div className="col-span-2 bg-white rounded-xl p-12 text-center shadow-md border border-gray-200">
            <Package className="mx-auto text-gray-300 mb-4" size={64} />
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              No Orders Found
            </h3>
            <p className="text-gray-500">No orders found with this status</p>
          </div>
        ) : (
          orders.map((order, index) => (
            <OrderCard
              key={order._id}
              order={order}
              index={index}
              variant="grid"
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

export const dynamic = "force-dynamic";

export default function AllOrdersPage() {
  return (
    <Suspense fallback={<Loader />}>
      <AllOrdersContent />
    </Suspense>
  );
}
