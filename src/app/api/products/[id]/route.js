import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";

// GET - Fetch single product with all details
export async function GET(request, { params }) {
  try {
    await connectDB();
    const { id } = await params;

    // Find product by ID
    const product = await Product.findById(id);

    if (!product) {
      return NextResponse.json(
        { success: false, error: "Product not found" },
        { status: 404 }
      );
    }

    // Ensure images is always an array
    const imagesArray = product.images && Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product.image
      ? [product.image]
      : [];

    // Return product with all details
    return NextResponse.json({
      success: true,
      product: {
        _id: product._id,
        id: product._id, // Also include as 'id' for compatibility
        name: product.name,
        category: product.category,
        image: product.image,
        images: imagesArray, // Always return as array
        description: product.description,
        detailedDescription: product.detailedDescription,
        benefits: product.benefits || [],
        ingredients: product.ingredients,
        origin: product.origin,
        storage: product.storage,
        shelfLife: product.shelfLife,
        mainPrice: product.mainPrice,
        discountPrice: product.discountPrice,
        priceRange: product.priceRange, // For backward compatibility
        weightOptions: product.weightOptions || [],
        rating: product.rating || 0,
        reviews: product.reviews || 0,
        status: product.status,
        inStock: product.inStock,
        featured: product.featured,
        preOrder: product.preOrder,
        comingSoon: product.comingSoon,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
      },
    });
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch product", details: error.message },
      { status: 500 }
    );
  }
}

// PATCH - Update product
export async function PATCH(request, { params }) {
  try {
    await connectDB();
    const { id } = await params;
    const body = await request.json();
    const { image, images } = body;

    // Check if product exists
    const existingProduct = await Product.findById(id);
    if (!existingProduct) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    // Prepare update data
    const updateData = { ...body };

    // Handle images array - ensure image field is set correctly
    if (images !== undefined && Array.isArray(images)) {
      if (images.length > 0) {
        // Set main image to first image in array if not explicitly provided
        updateData.image = image || images[0];
        updateData.images = images;
      } else {
        // Empty images array - validate that we have at least main image
        if (!image && !existingProduct.image) {
          return NextResponse.json(
            { error: "At least one product image is required" },
            { status: 400 }
          );
        }
        updateData.images = [];
        updateData.image = image || existingProduct.image;
      }
    } else if (image) {
      // If only image is provided, ensure it's in images array
      updateData.images = [image];
    }

    // Ensure images is always an array in updateData
    if (updateData.images && !Array.isArray(updateData.images)) {
      updateData.images = [updateData.images];
    }

    // Update the product
    const product = await Product.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    // Ensure images array is always present in response
    const imagesArray = product.images && Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product.image
      ? [product.image]
      : [];

    return NextResponse.json({ 
      success: true, 
      product: {
        ...product.toObject(),
        images: imagesArray,
      }
    });
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json(
      { error: "Failed to update product", details: error.message },
      { status: 500 }
    );
  }
}

// DELETE - Delete product
export async function DELETE(request, { params }) {
  try {
    await connectDB();
    const { id } = await params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    return NextResponse.json(
      { error: "Failed to delete product", details: error.message },
      { status: 500 }
    );
  }
}

