"use client";
import {
  Heart,
  Minus,
  Plus,
  Share2,
  ShoppingCart,
  Package,
  Truck,
  Shield,
  ArrowLeft,
  Check,
} from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";
import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";
import Loader from "@/components/Loader";
import ProductCard from "@/components/ProductCard";
import { whatsappLink } from "@/lib/siteConfig";
import { getDefaultVariant, getVariants } from "@/lib/variants";
import { FaWhatsapp } from "react-icons/fa";

const ProductDetails = () => {
  // All hooks must be called at the top, before any conditional returns
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const { addToCart, setIsCartOpen } = useCart();
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedLabel, setSelectedLabel] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  // Load other available products from the same category
  useEffect(() => {
    if (!product?.category) return;
    const currentId = String(product._id || product.id);
    fetch(
      `/api/products?status=available&category=${encodeURIComponent(
        product.category
      )}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (!data.success) return;
        setRelatedProducts(
          data.products
            .filter((p) => String(p._id || p.id) !== currentId)
            .slice(0, 4)
        );
      })
      .catch(() => setRelatedProducts([]));
  }, [product]);

  // Product images (using images array if available, otherwise use main image)
  const productImages = useMemo(() => {
    if (!product) return [];
    if (
      product.images &&
      Array.isArray(product.images) &&
      product.images.length > 0
    ) {
      return product.images;
    }
    if (product.image) {
      return [product.image];
    }
    return [];
  }, [product]);

  // Reset selected image when product images change
  useEffect(() => {
    if (productImages.length > 0 && selectedImage >= productImages.length) {
      setSelectedImage(0);
    }
  }, [productImages, selectedImage]);

  const fetchProduct = async () => {
    if (!id) {
      setLoading(false);
      setProduct(null);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`/api/products/${id}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success && data.product) {
        // Ensure all product data is properly set
        setProduct({
          ...data.product,
          // Ensure id is available (use _id if id doesn't exist)
          id: data.product.id || data.product._id,
        });
      } else {
        console.error("Product not found:", data.error || "Unknown error");
        setProduct(null);
        toast.error(data.error || "Product not found", {
          icon: "❌",
        });
      }
    } catch (error) {
      console.error("Error fetching product:", error);
      setProduct(null);
      toast.error("Failed to load product details. Please try again.", {
        icon: "❌",
      });
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center pt-36">
        <Loader text="Loading product..." />
      </main>
    );
  }

  // If product not found
  if (!product) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center pt-36">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Product Not Found
          </h1>
          <Link
            href="/"
            className="text-green-600 hover:text-green-700 font-semibold"
          >
            ← Back to Home
          </Link>
        </div>
      </main>
    );
  }

  // Weights and their prices; the default is the one sold at the front price
  const variants = getVariants(product);
  const selectedVariant =
    variants.find((v) => v.label === selectedLabel) ||
    getDefaultVariant(product);
  const isDefaultVariant =
    selectedVariant.label === getDefaultVariant(product).label;

  const unitPrice = selectedVariant.price;
  const totalPrice = unitPrice * quantity;
  // Show the crossed-out main price only for the default weight
  const mainPrice = isDefaultVariant
    ? product.mainPrice || unitPrice
    : unitPrice;
  const discountPrice =
    isDefaultVariant && product.discountPrice ? product.discountPrice : null;

  // Calculate discount percentage
  const discountPercentage =
    discountPrice && mainPrice > discountPrice
      ? Math.round(((mainPrice - discountPrice) / mainPrice) * 100)
      : 0;

  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  const handleAddToCart = () => {
    addToCart(product, selectedVariant.label, quantity, selectedVariant.price);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setIsCartOpen(true);
  };

  const whatsappOrderUrl = whatsappLink(
    `আসসালামু আলাইকুম, আমি অর্ডার করতে চাই:\n${product.name} (${selectedVariant.label}) × ${quantity}\nদাম: ৳${totalPrice.toLocaleString(
      "en-BD"
    )}\n${typeof window !== "undefined" ? window.location.href : ""}`
  );
  const isAvailable = product.status === "available";
  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(
      !isWishlisted ? "Added to wishlist!" : "Removed from wishlist!",
      {
        icon: !isWishlisted ? "❤️" : "💔",
      }
    );
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href,
        });
      } catch (err) {
        // User cancelled or error occurred - silently handle
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard!", {
        icon: "📋",
      });
    }
  };

  const renderStars = () => {
    const stars = [];
    const rating = product.rating || 0;
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else if (i - rating < 1) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-yellow-400" />);
      }
    }
    return stars;
  };

  return (
    <main className="min-h-screen bg-cream pb-28 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-32 md:pt-40">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6 flex items-center gap-2 text-sm text-gray-600"
        >
          <Link
            href="/"
            className="hover:text-green-600 transition flex items-center gap-1"
          >
            <ArrowLeft size={16} />
            হোম
          </Link>
          <span>/</span>
          <Link href="/#products" className="hover:text-green-600 transition">
            পণ্য
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{product.name}</span>
        </motion.div>

        {/* Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left: Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className="relative w-full aspect-square bg-white rounded-2xl shadow-lg overflow-hidden group">
              {productImages.length > 0 ? (
                <>
                  <img
                    src={productImages[selectedImage] || productImages[0]}
                    alt={product.name}
                    className="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                    fetchPriority="high"
                  />
                  {/* Image Navigation Arrows - Only show if multiple images */}
                  {productImages.length > 1 && (
                    <>
                      <button
                        onClick={() =>
                          setSelectedImage(
                            selectedImage > 0
                              ? selectedImage - 1
                              : productImages.length - 1
                          )
                        }
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
                        aria-label="Previous image"
                      >
                        <ArrowLeft size={20} />
                      </button>
                      <button
                        onClick={() =>
                          setSelectedImage(
                            selectedImage < productImages.length - 1
                              ? selectedImage + 1
                              : 0
                          )
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 rotate-180"
                        aria-label="Next image"
                      >
                        <ArrowLeft size={20} />
                      </button>
                      {/* Image Counter */}
                      <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium z-10">
                        {selectedImage + 1} / {productImages.length}
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <Package size={64} />
                </div>
              )}
              {/* Status Badge */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                <span
                  className={`inline-block px-4 py-2 rounded-full text-sm font-semibold shadow-md ${
                    product.status === "available"
                      ? "bg-green-500 text-white"
                      : "bg-yellow-400 text-green-900"
                  }`}
                >
                  {product.status === "available"
                    ? "স্টকে আছে"
                    : product.comingSoon || "আসছে"}
                </span>
                {product.featured && (
                  <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold shadow-md bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                    জনপ্রিয়
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Images - Always show if there are images */}
            {productImages.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">
                  {productImages.length > 1
                    ? `${productImages.length} Images`
                    : "Image"}
                </p>
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-green-300 scrollbar-track-gray-100">
                  {productImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative flex-shrink-0 w-24 h-24 md:w-28 md:h-28 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index
                          ? "border-green-600 shadow-lg scale-105 ring-2 ring-green-300"
                          : "border-gray-200 hover:border-green-400 hover:shadow-md"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      {selectedImage === index && (
                        <div className="absolute inset-0 bg-green-600/20 flex items-center justify-center">
                          <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right: Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col space-y-6"
          >
            {/* Product Name */}
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-forest leading-tight mb-3">
                {product.name}
              </h1>
              {/* Rating */}
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1">{renderStars()}</div>
                <span className="text-gray-600 text-sm">
                  ({product.rating || 0}) • {product.reviews || 0} রিভিউ
                </span>
              </div>
              {/* Category */}
              <Link
                href="/#products"
                className="inline-block text-green-600 hover:text-green-700 font-medium text-sm"
              >
                {product.category}
              </Link>
              {/* Trust chips */}
              <div className="flex flex-wrap gap-2 mt-3">
                {["ক্যাশ অন ডেলিভারি", "সারা দেশে ডেলিভারি", "১০০% ভেজালমুক্ত"].map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 bg-leaf text-forest text-[13px] font-medium px-2.5 py-1.5 rounded-full"
                  >
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="bg-white rounded-2xl p-6 border border-line">
              <div className="flex flex-col gap-2">
                {/* Unit Price Display */}
                <div className="flex items-baseline gap-3 flex-wrap">
                  {discountPrice ? (
                    <>
                      <span className="font-display text-4xl md:text-5xl font-bold text-forest">
                        ৳ {discountPrice.toLocaleString("en-BD")}
                      </span>
                      {mainPrice > 0 && (
                        <span className="text-2xl md:text-3xl font-semibold text-gray-400 line-through">
                          ৳ {mainPrice.toLocaleString("en-BD")}
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="font-display text-4xl md:text-5xl font-bold text-forest">
                      ৳ {mainPrice.toLocaleString("en-BD")}
                    </span>
                  )}
                  <span className="text-gray-600 text-lg">BDT</span>
                  <span className="text-sm text-gray-500">
                    / {selectedVariant.label}
                  </span>
                </div>
                {discountPercentage > 0 && (
                  <div className="flex items-center gap-2 mt-1">
                    <span className="inline-block bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      {discountPercentage}% ছাড়
                    </span>
                  </div>
                )}
              </div>

              {/* Total Price Display */}
              <div className="mt-4 pt-4 border-t border-line">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-semibold">
                    {quantity} {quantity === 1 ? "টি" : "টি"} × ৳{" "}
                    {unitPrice.toLocaleString("en-BD")}
                  </span>
                  <span className="font-display text-2xl font-bold text-forest">
                    ৳ {totalPrice.toLocaleString("en-BD")}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-1">মোট মূল্য</p>
              </div>
              {product.preOrder && (
                <div className="mt-3 pt-3 border-t border-line">
                  <span className="inline-block bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    প্রি-অর্ডার সুবিধা
                  </span>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-3 text-lg">
                পণ্যের বিবরণ
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                {product.description}
              </p>
              {product.detailedDescription && (
                <p className="text-gray-600 leading-relaxed text-sm">
                  {product.detailedDescription}
                </p>
              )}
            </div>
            {/* Benefits - Only show if product.benefits exists from API */}
            {product.benefits &&
              Array.isArray(product.benefits) &&
              product.benefits.length > 0 && (
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-4 text-lg">
                    কেন আমাদের পণ্য?
                  </h3>
                  <div className="space-y-3">
                    {product.benefits.map((benefit, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <Check
                          className="text-green-600 mt-0.5 flex-shrink-0"
                          size={20}
                        />
                        <span className="text-gray-700">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

            {/* Product Information Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Origin */}
              {product.origin && (
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">
                    উৎস
                  </h4>
                  <p className="text-gray-700 text-sm">{product.origin}</p>
                </div>
              )}

              {/* Storage */}
              {product.storage && (
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">
                    সংরক্ষণ
                  </h4>
                  <p className="text-gray-700 text-sm">{product.storage}</p>
                </div>
              )}

              {/* Shelf Life */}
              {product.shelfLife && (
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">
                    মেয়াদ
                  </h4>
                  <p className="text-gray-700 text-sm">{product.shelfLife}</p>
                </div>
              )}

              {/* Ingredients */}
              {product.ingredients && (
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">
                    উপাদান
                  </h4>
                  <p className="text-gray-700 text-sm">{product.ingredients}</p>
                </div>
              )}
            </div>
            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              {variants.length > 1 && (
                <div>
                  <p className="font-semibold text-gray-900 mb-2">ওজন:</p>
                  <div className="flex flex-wrap gap-2">
                    {variants.map((v) => {
                      const active = v.label === selectedVariant.label;
                      return (
                        <button
                          key={v.label}
                          type="button"
                          onClick={() => setSelectedLabel(v.label)}
                          aria-pressed={active}
                          className={`px-4 py-2.5 rounded-xl border-2 text-left transition ${
                            active
                              ? "border-green-700 bg-green-50 text-green-900"
                              : "border-gray-200 bg-white text-gray-700 hover:border-green-400"
                          }`}
                        >
                          <span className="block font-semibold">{v.label}</span>
                          <span className="block text-sm">
                            ৳{v.price.toLocaleString("en-BD")}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              <div className="flex items-center gap-4">
                <label className="font-semibold text-gray-900">পরিমাণ:</label>
                <div className="flex items-center border-2 border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={decreaseQuantity}
                    disabled={quantity === 1}
                    className="px-4 py-3 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(
                        Math.max(1, Number.parseInt(e.target.value) || 1)
                      )
                    }
                    className="w-20 text-center py-3 text-black border-x-2 border-gray-300 focus:outline-none font-semibold"
                    min="1"
                  />
                  <button
                    onClick={increaseQuantity}
                    className="px-4 py-3 text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={product.status !== "available"}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-xl text-lg"
              >
                <ShoppingCart size={24} />
                {product.status === "available"
                  ? "কার্টে যোগ করুন"
                  : "শীঘ্রই আসছে"}
              </motion.button>

              {isAvailable && (
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full border-2 border-[#146C3A] text-[#146C3A] hover:bg-green-50 font-bold py-3.5 rounded-xl flex items-center justify-center gap-3 transition text-lg"
                >
                  <FaWhatsapp size={24} />
                  WhatsApp এ অর্ডার করুন
                </a>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4 border-t border-gray-200">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWishlist}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all ${
                  isWishlisted
                    ? "bg-red-50 text-red-600 border-2 border-red-200"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-gray-200"
                }`}
              >
                <Heart
                  size={20}
                  className={isWishlisted ? "fill-red-600" : ""}
                />
                <span>উইশলিস্ট</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleShare}
                className="flex-1 flex items-center justify-center bottom-0 gap-2 px-4 py-3 rounded-lg font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-gray-200 transition-all"
              >
                <Share2 size={20} />
                <span>শেয়ার করুন</span>
              </motion.button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
              <div className="text-center">
                <Truck className="mx-auto text-green-600 mb-2" size={24} />
                <p className="text-xs text-gray-600 font-medium">
                  সারা দেশে ডেলিভারি
                </p>
              </div>
              <div className="text-center">
                <Shield className="mx-auto text-green-600 mb-2" size={24} />
                <p className="text-xs text-gray-600 font-medium">নিরাপদ পণ্য</p>
              </div>
              <div className="text-center">
                <Package className="mx-auto text-green-600 mb-2" size={24} />
                <p className="text-xs text-gray-600 font-medium">তাজা পণ্য</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-forest mb-6">
              এরকম আরও প্রোডাক্ট
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p._id || p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile sticky order bar */}
      {isAvailable && (
        <div className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-gray-200 shadow-[0_-6px_20px_rgba(0,0,0,0.08)] px-4 pt-3 pb-4 safe-area-bottom">
          <div className="flex items-center justify-between mb-2 text-sm">
            <span className="text-gray-600">
              {quantity} × ৳{unitPrice.toLocaleString("en-BD")}
            </span>
            <span className="font-bold text-green-800 text-lg">
              মোট ৳{totalPrice.toLocaleString("en-BD")}
            </span>
          </div>
          <div className="flex gap-2">
            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp এ অর্ডার করুন"
              className="w-12 h-12 flex-none rounded-xl border-2 border-[#146C3A] text-[#146C3A] flex items-center justify-center"
            >
              <FaWhatsapp size={24} />
            </a>
            <button
              onClick={handleAddToCart}
              className="flex-1 h-12 rounded-xl border-2 border-green-800 text-green-800 font-semibold"
            >
              কার্টে যোগ
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-[1.2] h-12 rounded-xl bg-forest text-white font-bold"
            >
              এখনই কিনুন
            </button>
          </div>
        </div>
      )}
    </main>
  );
};

export default ProductDetails;
