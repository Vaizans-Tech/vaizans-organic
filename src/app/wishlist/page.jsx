"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/lib/useProducts";
import { useWishlist } from "@/lib/useWishlist";

// Products saved with the heart button. Kept in this browser only,
// since the shop has no customer accounts.
export default function WishlistPage() {
  const { products, loading } = useProducts();
  const wishlist = useWishlist();
  const saved = products.filter((p) => wishlist.has(p._id || p.id));

  return (
    <main className="bg-cream min-h-[60vh]">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-5 md:py-10 flex flex-col gap-4 md:gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-2xl md:text-4xl font-bold text-forest">আমার পছন্দের তালিকা</h1>
          <p className="text-sm text-muted">
            ❤️ চাপ দিয়ে রাখা পণ্যগুলো এখানে থাকে। তালিকাটা শুধু এই ফোন বা কম্পিউটারে সেভ থাকে।
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {Array.from({ length: 4 }, (_, i) => (
              <ProductCard key={i} loading />
            ))}
          </div>
        ) : saved.length === 0 ? (
          <div className="flex flex-col items-center text-center py-14 gap-3 text-muted">
            <Heart size={52} strokeWidth={1.4} className="text-[#CFC6B4]" />
            <p className="font-semibold text-ink">এখনো কোনো পণ্য রাখেননি</p>
            <p className="text-sm max-w-xs">পণ্যের ছবির কোণায় ❤️ চাপ দিলে সেটা এখানে চলে আসবে।</p>
            <Link
              href="/#products"
              className="min-h-11 px-5 rounded-xl border border-forest text-forest font-semibold hover:bg-leaf inline-flex items-center"
            >
              পণ্য দেখুন
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {saved.map((p) => (
              <ProductCard key={p._id || p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
