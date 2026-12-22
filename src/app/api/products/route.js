import { requireAdmin } from "@/lib/auth";
import { NextResponse } from "next/server";
import { normalizeVariants } from "@/lib/variants";
import { isSlugTaken, SLUG_TAKEN, slugForSave } from "@/lib/productUrl";

// With per-weight prices, weightOptions mirrors the variant labels
function variantFields(variants, weightOptions) {
  const clean = normalizeVariants(variants);
  return {
    variants: clean,
    weightOptions:
      clean.length > 0
        ? clean.map((v) => v.label)
        : Array.isArray(weightOptions)
        ? weightOptions
        : [],
  };
}
import prisma, { serializeProduct } from "@/lib/prisma";

// GET - Fetch all products
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const status = searchParams.get("status");
    const featured = searchParams.get("featured");
    const search = searchParams.get("search");

    const where = {};

    if (category) {
      where.category = category;
    }

    if (status) {
      where.status = status;
    }

    if (featured === "true") {
      where.featured = true;
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { category: { contains: search, mode: "insensitive" } },
      ];
    }

    const products = await prisma.product.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      success: true,
      products: products.map(serializeProduct),
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products", details: error.message },
      { status: 500 }
    );
  }
}

// POST - Create new product
export async function POST(request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const body = await request.json();
    const {
      name,
      slug,
      category,
      image,
      images,
      description,
      detailedDescription,
      benefits,
      ingredients,
      origin,
      storage,
      shelfLife,
      mainPrice,
      discountPrice,
      weightOptions,
      variants,
      rating,
      reviews,
      status,
      inStock,
      featured,
      preOrder,
      comingSoon,
    } = body;

    // Validation
    if (!name || !category || !description) {
      return NextResponse.json(
        { error: "Name, category, and description are required" },
        { status: 400 }
      );
    }

    // If no main image provided, use first image from images array
    const mainImage = image || (images && images.length > 0 ? images[0] : null);

    if (!mainImage) {
      return NextResponse.json(
        { error: "At least one product image is required" },
        { status: 400 }
      );
    }

    if (!mainPrice || mainPrice <= 0) {
      return NextResponse.json(
        { error: "Main price is required and must be greater than 0" },
        { status: 400 }
      );
    }

    if (discountPrice && discountPrice >= mainPrice) {
      return NextResponse.json(
        { error: "Discount price must be less than main price" },
        { status: 400 }
      );
    }

    let cleanSlug;
    try {
      cleanSlug = slugForSave(slug);
    } catch (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    const product = await prisma.product.create({
      data: {
        name,
        slug: cleanSlug,
        category,
        image: mainImage,
        images: Array.isArray(images) ? images : [mainImage],
        description,
        detailedDescription: detailedDescription || "",
        benefits: Array.isArray(benefits) ? benefits : [],
        ingredients: ingredients || "",
        origin: origin || "",
        storage: storage || "",
        shelfLife: shelfLife || "",
        mainPrice: Number(mainPrice),
        discountPrice: discountPrice ? Number(discountPrice) : null,
        ...variantFields(variants, weightOptions),
        rating: Number(rating) || 0,
        reviews: Number(reviews) || 0,
        status: status || "available",
        inStock: inStock !== undefined ? Boolean(inStock) : true,
        featured: Boolean(featured),
        preOrder: Boolean(preOrder),
        comingSoon: comingSoon || "",
      },
    });

    return NextResponse.json(
      { success: true, product: serializeProduct(product) },
      { status: 201 }
    );
  } catch (error) {
    if (isSlugTaken(error)) {
      return NextResponse.json({ error: SLUG_TAKEN }, { status: 400 });
    }
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Failed to create product", details: error.message },
      { status: 500 }
    );
  }
}
