// Seeds the database with the sample products from src/lib/data/Products.js.
// Only inserts into empty tables, so it is safe to run more than once.
// Usage: npm run db:seed
import { PrismaClient } from "@prisma/client";
import { products } from "../src/lib/data/Products.js";

const prisma = new PrismaClient();

async function main() {
  if ((await prisma.category.count()) === 0) {
    const names = [...new Set(products.map((p) => p.category))];
    await prisma.category.createMany({
      data: names.map((name, i) => ({ name, order: i })),
    });
    console.log(`Seeded ${names.length} categories`);
  } else {
    console.log("Categories already exist, skipping");
  }

  if ((await prisma.product.count()) === 0) {
    // The API sorts newest first, so give product 1 the newest timestamp
    for (const p of products) {
      await prisma.product.create({
        data: {
          name: p.name,
          category: p.category,
          image: p.image,
          images: [p.image],
          description: p.description,
          detailedDescription: p.detailedDescription || "",
          benefits: p.benefits || [],
          ingredients: p.ingredients || "",
          origin: p.origin || "",
          storage: p.storage || "",
          shelfLife: p.shelfLife || "",
          mainPrice: p.mainPrice ?? p.priceRange?.min ?? 0,
          discountPrice: p.discountPrice ?? null,
          weightOptions: p.weightOptions || [],
          rating: p.rating || 0,
          reviews: p.reviews || 0,
          status: p.status || "available",
          inStock: p.inStock ?? true,
          featured: Boolean(p.featured),
          preOrder: Boolean(p.preOrder),
          comingSoon: p.comingSoon || "",
          createdAt: new Date(Date.now() - p.id * 1000),
        },
      });
    }
    console.log(`Seeded ${products.length} products`);
  } else {
    console.log("Products already exist, skipping");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
