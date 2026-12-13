"use client";
import {
  FaShoppingCart,
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
} from "react-icons/fa";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product, loading }) {
  const { addToCart } = useCart();
  const reviews = product?.reviews;
  const rating = product?.rating;
  const renderStars = () => {
    const stars = [];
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

  // Get price display (supports both new mainPrice/discountPrice and old priceRange)
  const displayPrice = product?.mainPrice
    ? product.discountPrice
      ? {
          main: product.mainPrice,
          discount: product.discountPrice,
        }
      : {
          main: product.mainPrice,
        }
    : product?.priceRange
    ? {
        main: product.priceRange.max,
        discount:
          product.priceRange.min !== product.priceRange.max
            ? product.priceRange.min
            : null,
      }
    : null;

  // Get product ID (support both _id from API and id from static data)
  const productId = product._id || product.id;

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow overflow-hidden animate-pulse">
        {/* Image */}
        <div className="w-full h-32 sm:h-40 md:h-48 bg-gray-200" />

        {/* Content */}
        <div className="p-2 sm:p-3 space-y-2">
          {/* Title */}
          <div className="h-4 bg-gray-200 rounded w-3/4" />

          {/* Description */}
          <div className="h-3 bg-gray-200 rounded w-full" />
          <div className="h-3 bg-gray-200 rounded w-5/6" />

          {/* Price */}
          <div className="h-4 bg-gray-200 rounded w-1/3" />

          {/* Button */}
          <div className="h-8 bg-gray-300 rounded w-full mt-2" />
        </div>
      </div>
    );
  }

  return (
    <Link href={`/pages/productDetails/${productId}`} className="block h-full">
      <div
        className="
    bg-white 
    rounded-lg 
    shadow 
    hover:shadow-xl 
    transition-shadow 
    overflow-hidden 
    h-full 
    flex 
    flex-col 
    relative
  "
      >
        {/* Featured Badge */}
        {product?.featured && (
          <div className="absolute top-2 left-2 z-10">
            <span
              className="
          bg-gradient-to-r from-green-600 to-green-700 
          text-white 
          px-2 sm:px-3 
          py-0.5 sm:py-1 
          rounded-full 
          text-[10px] sm:text-xs 
          font-bold 
          shadow
        "
            >
              জনপ্রিয়
            </span>
          </div>
        )}

        {/* Status Badge */}
        {product?.status === "available" && product?.inStock && (
          <div className="absolute top-2 right-2 z-10">
            <span
              className="
          bg-green-500 
          text-white 
          px-2 sm:px-3 
          py-0.5 sm:py-1 
          rounded-full 
          text-[10px] sm:text-xs 
          font-bold 
          shadow
        "
            >
              স্টকে আছে
            </span>
          </div>
        )}

        {/* Image */}
        <img
          src={product.image}
          alt={product.name}
          className="
        w-full 
        h-full
        object-cover
      "
        />

        {/* Content */}
        <div className="p-1 sm:p-4 md:p-5 flex flex-col flex-1 justify-between">
          <div>
            {/* Title */}
            <h3
              className="
          text-sm 
          sm:text-base 
          md:text-lg 
          font-semibold 
          text-green-900 
          mb-1 sm:mb-2
        "
            >
              {product.name}
            </h3>

            {/* Description */}
            <p
              className="
          text-xs 
          sm:text-sm 
          text-green-800 
          line-clamp-2 
          mb-2 sm:mb-3
        "
            >
              {product.description}
            </p>

            {/* Price */}
            {displayPrice && product.status === "available" && (
              <div className="mb-2 sm:mb-3">
                {displayPrice.discount ? (
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 font-bold text-sm sm:text-base">
                      ৳{displayPrice.discount.toLocaleString("en-BD")}
                    </span>
                    <span className="text-gray-400 line-through text-xs sm:text-sm">
                      ৳{displayPrice.main.toLocaleString("en-BD")}
                    </span>
                  </div>
                ) : (
                  <p className="text-green-600 font-bold text-sm sm:text-base">
                    ৳{displayPrice.main.toLocaleString("en-BD")}
                  </p>
                )}
              </div>
            )}

            {/* Rating */}
            {product.rating > 0 && (
              <div className="flex items-center lg:text-sm text-xs gap-[1px] md:gap-[3px] lg:gap-1 md:mb-3 mb-2">
                {renderStars()}
                <span className="text-gray-600  ml-1 md:ml-0">
                  ({reviews || 0} রিভিউ)
                </span>
              </div>
            )}
          </div>

          {/* Action */}
          <div>
            {product.status === "upcoming" && (
              <span
                className="
            inline-block 
            bg-yellow-400 
            text-green-900 
            px-3 
            py-1 
            rounded-lg 
            text-xs sm:text-sm 
            font-medium
          "
              >
                {product.comingSoon || "আসছে"}
              </span>
            )}

            {product.status === "available" && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  const defaultVariant = product.weightOptions?.[0] || "1 কেজি";
                  const defaultPrice =
                    product.discountPrice ||
                    product.mainPrice ||
                    product.priceRange?.min ||
                    product.priceRange?.max ||
                    1000;
                  addToCart(product, defaultVariant, 1, defaultPrice);
                }}
                className="
              w-full 
              bg-green-800 
              hover:bg-green-700 
              text-white 
              px-3 sm:px-4 
              md:py-2 py-1
              rounded-lg 
              text-sm sm:text-base 
              font-medium 
              transition 
              
            "
              >
                কার্টে যোগ করুন
              </button>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
