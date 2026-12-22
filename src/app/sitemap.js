import prisma from "@/lib/prisma";
import { siteConfig } from "@/lib/siteConfig";
import { productHref } from "@/lib/productUrl";

// Rebuild the sitemap at most once an hour so new products show up
export const revalidate = 3600;

export default async function sitemap() {
  const base = siteConfig.url;
  let products = [];
  try {
    products = await prisma.product.findMany({
      where: { status: { not: "out_of_stock" } },
      select: { id: true, slug: true, updatedAt: true },
    });
  } catch (error) {
    console.error("Sitemap error:", error);
  }

  return [
    { url: base, lastModified: new Date(), priority: 1 },
    ...products.map((p) => ({
      url: `${base}${productHref(p)}`,
      lastModified: p.updatedAt,
      priority: 0.8,
    })),
  ];
}
