import prisma from "@/lib/prisma";
import { siteConfig } from "@/lib/siteConfig";

// Rebuild the sitemap at most once an hour so new products show up
export const revalidate = 3600;

export default async function sitemap() {
  const base = siteConfig.url;
  let products = [];
  try {
    products = await prisma.product.findMany({
      where: { status: { not: "out_of_stock" } },
      select: { id: true, updatedAt: true },
    });
  } catch (error) {
    console.error("Sitemap error:", error);
  }

  return [
    { url: base, lastModified: new Date(), priority: 1 },
    ...products.map((p) => ({
      url: `${base}/pages/productDetails/${p.id}`,
      lastModified: p.updatedAt,
      priority: 0.8,
    })),
  ];
}
