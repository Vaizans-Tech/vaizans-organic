import { cache } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import prisma, { parseId, serializeProduct } from "@/lib/prisma";
import { siteConfig } from "@/lib/siteConfig";
import { getVariants } from "@/lib/variants";
import { productHref } from "@/lib/productUrl";
import ProductDetails from "./ProductDetails";

// Product pages are rendered on the server so customers see the product
// straight away and Google / Facebook read the real content, not a loader.
// Prices change from the dashboard, so always render fresh.
export const dynamic = "force-dynamic";

// One database read shared by generateMetadata and the page.
// The address is either the product's slug or its numeric id.
const getProduct = cache(async (param) => {
  const key = decode(param);
  if (!key) return null;
  const id = parseId(key);
  try {
    const product = await prisma.product.findUnique({
      where: id ? { id } : { slug: key },
    });
    return product ? { ...serializeProduct(product), id: product.id } : null;
  } catch (error) {
    console.error("Product page error:", error);
    return null;
  }
});

// A malformed %-escape in the address just means "no such product"
const decode = (value) => {
  try {
    return decodeURIComponent(String(value || ""));
  } catch {
    return "";
  }
};

const absolute = (path) => (path?.startsWith("http") ? path : `${siteConfig.url}${path || ""}`);

export async function generateMetadata({ params }) {
  const product = await getProduct((await params).slug);
  if (!product) return { title: "প্রোডাক্ট পাওয়া যায়নি" };

  const price = product.discountPrice || product.mainPrice;
  const description = `${product.description} — দাম ৳${price}। সারা দেশে ক্যাশ অন ডেলিভারি।`;

  return {
    title: product.name,
    description,
    alternates: { canonical: productHref(product) },
    openGraph: {
      title: product.name,
      description,
      images: product.image ? [{ url: product.image, alt: product.name }] : [],
    },
  };
}

const AVAILABILITY = {
  available: "https://schema.org/InStock",
  upcoming: "https://schema.org/PreOrder",
  out_of_stock: "https://schema.org/OutOfStock",
};

// Google "Product" structured data: name, photos, price and stock in search results
function productJsonLd(product) {
  const prices = getVariants(product).map((v) => v.price).filter((p) => p > 0);
  const low = prices.length ? Math.min(...prices) : product.discountPrice || product.mainPrice;
  const high = prices.length ? Math.max(...prices) : low;
  const url = `${siteConfig.url}${productHref(product)}`;
  const common = {
    priceCurrency: "BDT",
    availability: AVAILABILITY[product.status] || AVAILABILITY.available,
    url,
  };

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: (product.images || []).map(absolute),
    category: product.category,
    brand: { "@type": "Brand", name: siteConfig.name },
    offers:
      low === high
        ? { "@type": "Offer", price: low, ...common }
        : { "@type": "AggregateOffer", lowPrice: low, highPrice: high, offerCount: prices.length, ...common },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  // /products/11 -> /products/khejur-patali-gur once the product has a slug
  if (product.slug && decode(slug) !== product.slug) {
    permanentRedirect(productHref(product));
  }

  return (
    <>
      <script
        type="application/ld+json"
        // "<" is escaped so product text can never close the script tag
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd(product)).replace(/</g, "\\u003c"),
        }}
      />
      <ProductDetails product={product} />
    </>
  );
}
