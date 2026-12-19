"use client";
import {
  Banknote,
  ChevronDown,
  Heart,
  Minus,
  Package,
  Plus,
  Share2,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import { useParams } from "next/navigation";
import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { FaWhatsapp } from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import Loader from "@/components/Loader";
import ProductCard from "@/components/ProductCard";
import { siteConfig, whatsappLink } from "@/lib/siteConfig";
import { getDefaultVariant, getVariants } from "@/lib/variants";
import { CATEGORY_LABELS, isOnSale, useProducts } from "@/lib/useProducts";
import { useWishlist } from "@/lib/useWishlist";
import { DELIVERY, taka } from "@/lib/delivery";

// One collapsible row of product information
function Accordion({ title, open, onToggle, children }) {
  return (
    <div className="border-b border-line last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="w-full min-h-[52px] px-4 flex items-center justify-between gap-3 text-left text-[15px] font-semibold text-forest"
      >
        {title}
        <ChevronDown size={18} className={`flex-none transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-4 pb-4 text-[#4A4840] leading-relaxed">{children}</div>}
    </div>
  );
}

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { products } = useProducts();
  const wishlist = useWishlist();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedLabel, setSelectedLabel] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [openSection, setOpenSection] = useState(0);
  const [pageUrl, setPageUrl] = useState("");
  const galleryRef = useRef(null);

  useEffect(() => {
    setPageUrl(window.location.href);
  }, [id]);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    let alive = true;
    setLoading(true);
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (!alive) return;
        if (data.success && data.product) {
          setProduct({ ...data.product, id: data.product.id || data.product._id });
        } else {
          setProduct(null);
        }
      })
      .catch(() => alive && setProduct(null))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [id]);

  const productImages = useMemo(() => {
    if (!product) return [];
    if (Array.isArray(product.images) && product.images.length > 0) return product.images;
    return product.image ? [product.image] : [];
  }, [product]);

  // Same category first, then the rest
  const related = useMemo(() => {
    if (!product) return [];
    const others = products.filter((p) => String(p._id || p.id) !== String(product.id));
    return [
      ...others.filter((p) => p.category === product.category),
      ...others.filter((p) => p.category !== product.category),
    ].slice(0, 4);
  }, [products, product]);

  if (loading) {
    return (
      <main className="min-h-[60vh] bg-cream flex items-center justify-center">
        <Loader text="পণ্য লোড হচ্ছে..." />
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-[60vh] bg-cream flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold text-forest mb-3">পণ্যটি পাওয়া যায়নি</h1>
          <Link href="/#products" className="text-forest font-semibold underline">
            সব পণ্য দেখুন
          </Link>
        </div>
      </main>
    );
  }

  const variants = getVariants(product);
  const defaultVariant = getDefaultVariant(product);
  const selected = variants.find((v) => v.label === selectedLabel) || defaultVariant;
  const isDefault = selected.label === defaultVariant.label;
  const sale = isDefault && isOnSale(product);
  const discountPercent = sale
    ? Math.round(((product.mainPrice - product.discountPrice) / product.mainPrice) * 100)
    : 0;
  const total = selected.price * quantity;
  const isAvailable = product.status === "available";
  const saved = wishlist.has(product.id);
  const categoryLabel = CATEGORY_LABELS[product.category] || product.category;

  const whatsappOrderUrl = whatsappLink(
    `আসসালামু আলাইকুম, আমি অর্ডার করতে চাই:\n${product.name} (${selected.label}) × ${quantity}\nদাম: ${taka(total)}\n${pageUrl}`
  );

  const handleAddToCart = () => addToCart(product, selected.label, quantity, selected.price);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: product.name, text: product.description, url: window.location.href });
      } catch {
        // cancelled
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("লিংক কপি হয়েছে");
    }
  };

  // Track the visible photo while swiping on phones
  const onGalleryScroll = () => {
    const el = galleryRef.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== selectedImage) setSelectedImage(i);
  };

  const showImage = (i) => {
    setSelectedImage(i);
    const el = galleryRef.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  const sections = [
    {
      title: "বিবরণ",
      body: (
        <>
          <p>{product.description}</p>
          {product.detailedDescription && <p className="mt-2">{product.detailedDescription}</p>}
        </>
      ),
    },
    Array.isArray(product.benefits) &&
      product.benefits.length > 0 && {
        title: "উপকারিতা",
        body: (
          <ul className="list-disc pl-5 flex flex-col gap-1">
            {product.benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        ),
      },
    (product.ingredients || product.storage || product.shelfLife) && {
      title: "উপাদান, সংরক্ষণ ও মেয়াদ",
      body: (
        <div className="flex flex-col gap-1">
          {product.ingredients && (
            <span>
              <b>উপাদান:</b> {product.ingredients}
            </span>
          )}
          {product.storage && (
            <span>
              <b>সংরক্ষণ:</b> {product.storage}
            </span>
          )}
          {product.shelfLife && (
            <span>
              <b>মেয়াদ:</b> {product.shelfLife}
            </span>
          )}
        </div>
      ),
    },
    {
      title: "ডেলিভারি তথ্য",
      body: (
        <ul className="list-disc pl-5 flex flex-col gap-1">
          <li>
            ঢাকার ভেতরে {taka(DELIVERY.inside)}, ঢাকার বাইরে {taka(DELIVERY.outside)}
          </li>
          <li>{taka(DELIVERY.freeThreshold)} বা তার বেশি অর্ডারে ঢাকায় ফ্রি ডেলিভারি</li>
          <li>ক্যাশ অন ডেলিভারি: পণ্য হাতে পেয়ে টাকা দিন</li>
        </ul>
      ),
    },
  ].filter(Boolean);

  const qtyStepper = (size) => (
    <div className={`flex items-center border border-[#DDD5C4] rounded-[14px] bg-white ${size}`}>
      <button
        type="button"
        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
        disabled={quantity <= 1}
        aria-label="কমান"
        className="w-10 h-full flex items-center justify-center text-forest disabled:opacity-40"
      >
        <Minus size={16} strokeWidth={2.4} />
      </button>
      <span className="min-w-[22px] text-center font-bold text-base" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => setQuantity((q) => Math.min(100, q + 1))}
        aria-label="বাড়ান"
        className="w-10 h-full flex items-center justify-center text-forest"
      >
        <Plus size={16} strokeWidth={2.4} />
      </button>
    </div>
  );

  return (
    <main className="bg-cream pb-28 md:pb-16">
      <div className="max-w-7xl mx-auto md:px-6 lg:px-8 md:pt-6">
        {/* Breadcrumb (desktop) */}
        <nav aria-label="ব্রেডক্রাম্ব" className="hidden md:flex items-center gap-2 text-sm text-muted mb-5">
          <Link href="/" className="hover:text-forest">হোম</Link>
          <span aria-hidden="true">›</span>
          <Link href="/#products" className="hover:text-forest">{categoryLabel}</Link>
          <span aria-hidden="true">›</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-0 md:gap-10 lg:gap-14 items-start">
          {/* Gallery */}
          <div className="md:sticky md:top-36 flex flex-col gap-3">
            <div className="relative bg-[#F6F1E6] md:rounded-3xl overflow-hidden">
              <div
                ref={galleryRef}
                onScroll={onGalleryScroll}
                className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar aspect-[390/340] md:aspect-square"
              >
                {productImages.length > 0 ? (
                  productImages.map((img, i) => (
                    <img
                      key={img + i}
                      src={img}
                      alt={i === 0 ? product.name : `${product.name} ছবি ${i + 1}`}
                      fetchPriority={i === 0 ? "high" : undefined}
                      className="flex-none w-full h-full object-cover snap-center"
                    />
                  ))
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#CFC6B4]">
                    <Package size={64} />
                  </div>
                )}
              </div>
              {isAvailable && (sale || product.featured) && (
                <span
                  className={`absolute top-3 left-3 text-white text-xs font-bold px-2.5 py-1 rounded-full ${
                    sale ? "bg-clay" : "bg-forest-2"
                  }`}
                >
                  {sale ? `-${discountPercent}% ছাড়` : "বেস্ট সেলার"}
                </span>
              )}
              <button
                type="button"
                onClick={() => wishlist.toggle(product.id)}
                aria-pressed={saved}
                aria-label={saved ? "উইশলিস্ট থেকে সরান" : "উইশলিস্টে রাখুন"}
                className="absolute top-2.5 right-2.5 w-11 h-11 rounded-full bg-white flex items-center justify-center text-forest"
              >
                <Heart size={22} strokeWidth={1.8} className={saved ? "fill-red-700 text-red-700" : ""} />
              </button>
              {productImages.length > 1 && (
                <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2.5 py-0.5 rounded-full">
                  {selectedImage + 1} / {productImages.length}
                  <span className="md:hidden"> · সোয়াইপ করুন</span>
                </span>
              )}
            </div>
            {productImages.length > 1 && (
              <div className="hidden md:flex gap-3">
                {productImages.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => showImage(i)}
                    aria-label={`ছবি ${i + 1}`}
                    aria-pressed={selectedImage === i}
                    className={`w-20 h-20 rounded-xl overflow-hidden bg-white ${
                      selectedImage === i ? "border-[3px] border-forest" : "border border-[#DDD5C4] opacity-80 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="px-4 md:px-0 pt-3.5 md:pt-0 flex flex-col gap-3.5 md:gap-5">
            <nav aria-label="ব্রেডক্রাম্ব" className="md:hidden flex flex-wrap items-center gap-1.5 text-xs text-muted">
              <Link href="/" className="text-muted">হোম</Link>
              <span aria-hidden="true">›</span>
              <Link href="/#products" className="text-muted">{categoryLabel}</Link>
              <span aria-hidden="true">›</span>
              <span className="text-ink">{product.name}</span>
            </nav>

            <div className="flex flex-col gap-1.5 md:gap-2.5">
              <h1 className="font-display text-[25px] md:text-4xl leading-tight font-bold text-forest">{product.name}</h1>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] md:text-sm">
                {product.rating > 0 && (
                  <span className="flex items-center gap-1">
                    <Star size={15} className="fill-[#D99A0B] text-[#D99A0B]" aria-hidden="true" />
                    <b>{Number(product.rating).toFixed(1)}</b>
                    <span className="text-muted">· {product.reviews || 0} রিভিউ</span>
                  </span>
                )}
                <span
                  className={`font-semibold text-xs px-2 py-0.5 rounded-md ${
                    isAvailable ? "bg-leaf text-forest" : "bg-wheat text-bark"
                  }`}
                >
                  {isAvailable ? "স্টকে আছে" : product.comingSoon || "শীঘ্রই আসছে"}
                </span>
                {product.origin && <span className="text-muted">উৎস: {product.origin.split(",")[0]}</span>}
              </div>
            </div>

            {/* Price */}
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="font-display text-[30px] md:text-[40px] font-bold text-forest">{taka(selected.price)}</span>
              {sale && <span className="text-lg md:text-xl text-[#77746A] line-through">{taka(product.mainPrice)}</span>}
              <span className="text-muted">/ {selected.label}</span>
            </div>

            {/* Weight */}
            {variants.length > 1 && (
              <div className="flex flex-col gap-2">
                <span className="font-semibold text-sm">ওজন</span>
                <div role="group" aria-label="ওজন" className="flex flex-wrap gap-2">
                  {variants.map((v) => {
                    const on = v.label === selected.label;
                    return (
                      <button
                        key={v.label}
                        type="button"
                        onClick={() => setSelectedLabel(v.label)}
                        aria-pressed={on}
                        className={`min-h-[46px] px-[18px] rounded-xl text-sm font-semibold text-forest transition ${
                          on ? "border-2 border-forest bg-leaf" : "border border-[#DDD5C4] bg-white hover:border-forest"
                        }`}
                      >
                        {v.label}
                        <span className="hidden md:inline font-normal text-muted"> · {taka(v.price)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Desktop buttons */}
            {isAvailable && (
              <div className="hidden md:flex flex-wrap items-center gap-3">
                {qtyStepper("h-[52px]")}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 min-w-[200px] h-[52px] rounded-[14px] bg-forest hover:bg-forest-2 text-white font-bold flex items-center justify-center gap-2 transition"
                >
                  <ShoppingCart size={20} />
                  কার্টে যোগ করুন · {taka(total)}
                </button>
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-[52px] px-5 rounded-[14px] border-2 border-wa text-wa font-semibold flex items-center gap-2 hover:bg-leaf transition"
                >
                  <FaWhatsapp size={20} />
                  WhatsApp এ অর্ডার
                </a>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="শেয়ার করুন"
                  className="w-[52px] h-[52px] rounded-[14px] border border-line bg-white text-forest flex items-center justify-center hover:bg-leaf"
                >
                  <Share2 size={20} />
                </button>
              </div>
            )}

            {/* Delivery info */}
            <div className="bg-white border border-line rounded-[14px] px-3.5 py-3 flex flex-col gap-2 text-[13px] md:text-sm">
              <div className="flex items-center gap-2.5">
                <Truck size={20} strokeWidth={1.8} className="text-forest flex-none" />
                <span>
                  ঢাকার ভেতরে <b>{taka(DELIVERY.inside)}</b> · ঢাকার বাইরে <b>{taka(DELIVERY.outside)}</b>
                  <span className="text-muted"> · {taka(DELIVERY.freeThreshold)}+ এ ঢাকায় ফ্রি</span>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Banknote size={20} strokeWidth={1.8} className="text-forest flex-none" />
                <span>ক্যাশ অন ডেলিভারি · পণ্য হাতে পেয়ে টাকা দিন</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="bg-white border border-line rounded-[14px] overflow-hidden">
              {sections.map((s, i) => (
                <Accordion
                  key={s.title}
                  title={s.title}
                  open={openSection === i}
                  onToggle={() => setOpenSection(openSection === i ? -1 : i)}
                >
                  {s.body}
                </Accordion>
              ))}
            </div>

            {/* Reviews summary */}
            {product.rating > 0 && (
              <section className="bg-white border border-line rounded-[14px] p-3.5 flex items-center gap-3.5">
                <div className="flex flex-col items-center min-w-16">
                  <span className="font-display text-[30px] font-bold text-forest leading-none">
                    {Number(product.rating).toFixed(1)}
                  </span>
                  <span className="text-xs text-muted mt-1">{product.reviews || 0} রিভিউ</span>
                </div>
                <div className="flex-1 flex flex-col gap-1.5">
                  <span className="text-[13px] text-[#4A4840]">কিনেছেন? আপনার অভিজ্ঞতা আমাদের জানান</span>
                  {siteConfig.facebook && (
                    <a
                      href={siteConfig.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="self-start font-semibold text-[13px] min-h-9 px-3 border border-forest rounded-[10px] inline-flex items-center text-forest hover:bg-leaf"
                    >
                      Facebook এ রিভিউ দিন
                    </a>
                  )}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="px-4 md:px-0 mt-6 md:mt-14 flex flex-col gap-2.5 md:gap-5">
            <h2 className="font-display text-lg md:text-3xl font-bold text-forest">এগুলোও নিতে পারেন</h2>
            <div className="flex md:grid md:grid-cols-4 gap-2.5 md:gap-6 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
              {related.map((p) => (
                <div key={p._id || p.id} className="flex-none w-[168px] md:w-auto">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile sticky add-to-cart bar */}
      {isAvailable && (
        <div className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-line px-4 pt-3 pb-4 flex items-center gap-2.5 safe-area-bottom">
          <a
            href={whatsappOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp এ অর্ডার"
            className="flex-none w-[52px] h-[52px] rounded-[14px] border-2 border-wa text-wa flex items-center justify-center"
          >
            <FaWhatsapp size={24} />
          </a>
          {qtyStepper("flex-none h-[52px]")}
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex-1 min-w-0 h-[52px] rounded-[14px] bg-forest text-white font-bold text-[15px] flex flex-col items-center justify-center leading-tight active:bg-forest-2"
          >
            <span>কার্টে যোগ করুন</span>
            <span className="text-xs font-medium text-leaf">মোট {taka(total)}</span>
          </button>
        </div>
      )}
    </main>
  );
};

export default ProductDetails;
