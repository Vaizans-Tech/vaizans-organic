import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Category from "@/models/Category";

// GET - Fetch all categories
export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const activeOnly = searchParams.get("activeOnly") === "true";

    let query = {};

    if (activeOnly) {
      query.isActive = true;
    }

    const categories = await Category.find(query).sort({ order: 1, createdAt: -1 });

    return NextResponse.json({ success: true, categories });
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json(
      { error: "Failed to fetch categories", details: error.message },
      { status: 500 }
    );
  }
}

// POST - Create new category
export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();
    const { name, description, icon, isActive, order } = body;

    // Validation
    if (!name) {
      return NextResponse.json(
        { error: "Category name is required" },
        { status: 400 }
      );
    }

    // Check if category already exists
    const existingCategory = await Category.findOne({ name });
    if (existingCategory) {
      return NextResponse.json(
        { error: "Category with this name already exists" },
        { status: 400 }
      );
    }

    const category = new Category({
      name,
      description: description || "",
      icon: icon || "",
      isActive: isActive !== undefined ? isActive : true,
      order: order || 0,
    });

    await category.save();

    return NextResponse.json(
      { success: true, category },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating category:", error);
    return NextResponse.json(
      { error: "Failed to create category", details: error.message },
      { status: 500 }
    );
  }
}

