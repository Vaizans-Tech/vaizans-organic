"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  Package,
  CheckCircle,
  Star,
  XCircle,
} from "lucide-react";
import ProductForm from "@/components/ProductForm";
import Loader from "@/components/Loader";
import toast from "react-hot-toast";

export const dynamic = "force-dynamic";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deletingId, setDeletingId] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/products");
      const data = await response.json();

      if (data.success) {
        setProducts(data.products);
      } else {
        toast.error("Failed to fetch products", { icon: "⚠️" });
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to fetch products. Please try again.", {
        icon: "⚠️",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleEdit = async (product) => {
    try {
      // Fetch full product details including images array
      const response = await fetch(
        `/api/products/${product._id || product.id}`
      );
      const data = await response.json();

      if (data.success && data.product) {
        setEditingProduct(data.product);
        setShowForm(true);
      } else {
        toast.error("Failed to load product details", { icon: "⚠️" });
        // Fallback to using the product from list
        setEditingProduct(product);
        setShowForm(true);
      }
    } catch (error) {
      console.error("Error fetching product details:", error);
      toast.error("Failed to load product details", { icon: "⚠️" });
      // Fallback to using the product from list
      setEditingProduct(product);
      setShowForm(true);
    }
  };

  const handleDelete = async (productId) => {
    if (
      !confirm(
        "Are you sure you want to delete this product? This action cannot be undone."
      )
    ) {
      return;
    }

    try {
      setDeletingId(productId);
      const response = await fetch(`/api/products/${productId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Product deleted successfully!", { icon: "✅" });
        fetchProducts();
      } else {
        toast.error(data.error || "Failed to delete product", { icon: "⚠️" });
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Failed to delete product. Please try again.", {
        icon: "⚠️",
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleFormSuccess = () => {
    fetchProducts();
  };

  // Filter products
  const filteredProducts = products.filter((product) => {
    if (!product) return false;

    const matchesSearch =
      searchQuery === "" ||
      (product.name &&
        product.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (product.description &&
        product.description
          .toLowerCase()
          .includes(searchQuery.toLowerCase())) ||
      (product.category &&
        product.category.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      categoryFilter === "all" || product.category === categoryFilter;
    const matchesStatus =
      statusFilter === "all" || product.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categories = [
    "all",
    ...new Set(products.filter((p) => p && p.category).map((p) => p.category)),
  ];

  if (loading) {
    return <Loader text="Loading products..." />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-12">
        {/* Total Products */}
        <div className="group bg-white rounded-2xl shadow-sm p-5 border hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Products</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {products.length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center group-hover:scale-105 transition">
              <Package className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        {/* Available */}
        <div className="group bg-white rounded-2xl shadow-sm p-5 border hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Available</p>
              <p className="text-3xl font-bold text-green-600 mt-1">
                {products.filter((p) => p.status === "available").length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center group-hover:scale-105 transition">
              <CheckCircle className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        {/* Featured */}
        <div className="group bg-white rounded-2xl shadow-sm p-5 border hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Featured</p>
              <p className="text-3xl font-bold text-yellow-600 mt-1">
                {products.filter((p) => p.featured).length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-yellow-100 flex items-center justify-center group-hover:scale-105 transition">
              <Star className="text-yellow-600" size={24} />
            </div>
          </div>
        </div>

        {/* Out of Stock */}
        <div className="group bg-white rounded-2xl shadow-sm p-5 border hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Out of Stock</p>
              <p className="text-3xl font-bold text-red-600 mt-1">
                {products.filter((p) => p.status === "out_of_stock").length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-red-100 flex items-center justify-center group-hover:scale-105 transition">
              <XCircle className="text-red-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Package className="text-green-600" size={32} />
              Products Management
            </h1>
            <p className="text-gray-600 mt-1">View and manage all products</p>
          </div>
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition shadow-lg"
          >
            <Plus size={20} />
            Add New Product
          </button>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
              />
            </div>

            <div className="relative">
              <Filter
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white text-gray-900"
              >
                <option value="all">All Categories</option>
                {categories
                  .filter((c) => c !== "all")
                  .map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
              </select>
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
            >
              <option value="all">All Status</option>
              <option value="available">Available</option>
              <option value="upcoming">Upcoming</option>
              <option value="out_of_stock">Out of Stock</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Package className="mx-auto text-gray-400 mb-4" size={64} />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No products found
            </h3>
            <p className="text-gray-600 mb-6">
              {searchQuery || categoryFilter !== "all" || statusFilter !== "all"
                ? "Try adjusting your filters"
                : "Get started by creating your first product"}
            </p>
            {!searchQuery &&
              categoryFilter === "all" &&
              statusFilter === "all" && (
                <button
                  onClick={handleCreate}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition"
                >
                  <Plus size={20} />
                  Add New Product
                </button>
              )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => {
              const cardContent = (
                <>
                  {/* Product Image */}
                  <div className="relative max-h-[400px] h-full max-w-[400px] min-w-[300px] w-full bg-gray-100 overflow-hidden">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name || "Product"}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = "/placeholder.png";
                          e.target.onerror = null;
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <Package size={48} />
                      </div>
                    )}
                    {product.featured && (
                      <div className="absolute top-2 right-2 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        Featured
                      </div>
                    )}
                    <div
                      className={`absolute top-2 left-2 px-3 py-1 rounded-full text-xs font-semibold ${
                        product.status === "available"
                          ? "bg-green-100 text-green-800"
                          : product.status === "upcoming"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {product.status === "available"
                        ? "Available"
                        : product.status === "upcoming"
                        ? "Upcoming"
                        : "Out of Stock"}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-gray-700">
                        {product.category}
                      </span>
                      <span className="text-sm font-semibold text-green-600">
                        {product.discountPrice ? (
                          <>
                            <span className="line-through text-gray-400 mr-2">
                              ৳{product.mainPrice?.toLocaleString("en-BD") || 0}
                            </span>
                            <span>
                              ৳{product.discountPrice.toLocaleString("en-BD")}
                            </span>
                          </>
                        ) : product.mainPrice ? (
                          <>৳{product.mainPrice.toLocaleString("en-BD")}</>
                        ) : product.priceRange ? (
                          <>
                            ৳{product.priceRange.min} - ৳
                            {product.priceRange.max}
                          </>
                        ) : (
                          <>৳0</>
                        )}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                      <span>⭐ {product.rating || 0}</span>
                      <span>•</span>
                      <span>{product.reviews || 0} reviews</span>
                      <span>•</span>
                      <span>
                        {product.inStock ? "In Stock" : "Out of Stock"}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-4 border-t border-gray-200">
                      <button
                        onClick={() => handleEdit(product)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition text-sm"
                      >
                        <Edit size={16} />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        disabled={deletingId === product._id}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition text-sm"
                      >
                        {deletingId === product._id ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        ) : (
                          <>
                            <Trash2 size={16} />
                            Delete
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </>
              );

              const cardClassName =
                "bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition";

              if (!mounted) {
                return (
                  <div key={product._id} className={cardClassName}>
                    {cardContent}
                  </div>
                );
              }

              return (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index * 0.05, 0.5) }}
                  className={cardClassName}
                  suppressHydrationWarning
                >
                  {cardContent}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Product Form Modal */}
      <ProductForm
        product={editingProduct}
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingProduct(null);
        }}
        onSuccess={handleFormSuccess}
      />
    </div>
  );
}
