import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";

// GET - Fetch all products
export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const status = searchParams.get("status");
    const featured = searchParams.get("featured");
    const search = searchParams.get("search");

    let query = {};

    if (category) {
      query.category = category;
    }

    if (status) {
      query.status = status;
    }

    if (featured === "true") {
      query.featured = true;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
      ];
    }

    const products = await Product.find(query).sort({ createdAt: -1 });

    // Ensure images array is always present in response
    const productsWithImages = products.map(product => ({
      ...product.toObject(),
      images: product.images && Array.isArray(product.images) ? product.images : (product.image ? [product.image] : []),
    }));

    return NextResponse.json({ success: true, products: productsWithImages });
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
  try {
    await connectDB();

    const body = await request.json();
    const {
      name,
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

    const product = new Product({
      name,
      category,
      image: mainImage,
      images: images && Array.isArray(images) ? images : (mainImage ? [mainImage] : []),
      description,
      detailedDescription: detailedDescription || "",
      benefits: benefits || [],
      ingredients: ingredients || "",
      origin: origin || "",
      storage: storage || "",
      shelfLife: shelfLife || "",
      mainPrice: mainPrice,
      discountPrice: discountPrice || null,
      rating: rating || 0,
      reviews: reviews || 0,
      status: status || "available",
      inStock: inStock !== undefined ? inStock : true,
      featured: featured || false,
      preOrder: preOrder || false,
      comingSoon: comingSoon || "",
    });

    await product.save();

    return NextResponse.json(
      { success: true, product },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Failed to create product", details: error.message },
      { status: 500 }
    );
  }
}

