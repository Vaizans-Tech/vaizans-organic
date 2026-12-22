import { requireAdmin } from "@/lib/auth";
import { NextResponse } from "next/server";
import prisma, { parseId, pick, serializeProduct } from "@/lib/prisma";
import { normalizeVariants } from "@/lib/variants";
import { isSlugTaken, SLUG_TAKEN, slugForSave } from "@/lib/productUrl";

const UPDATABLE_FIELDS = [
  "name",
  "slug",
  "category",
  "image",
  "images",
  "description",
  "detailedDescription",
  "benefits",
  "ingredients",
  "origin",
  "storage",
  "shelfLife",
  "mainPrice",
  "discountPrice",
  "weightOptions",
  "variants",
  "rating",
  "reviews",
  "status",
  "inStock",
  "featured",
  "preOrder",
  "comingSoon",
];

const notFound = (extra = {}) =>
  NextResponse.json({ ...extra, error: "Product not found" }, { status: 404 });

// GET - Fetch single product with all details
export async function GET(request, { params }) {
  try {
    const id = parseId((await params).id);
    const product = id && (await prisma.product.findUnique({ where: { id } }));

    if (!product) {
      return notFound({ success: false });
    }

    return NextResponse.json({ success: true, product: serializeProduct(product) });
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
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const id = parseId((await params).id);
    const body = await request.json();
    const { image, images } = body;

    const existingProduct = id && (await prisma.product.findUnique({ where: { id } }));
    if (!existingProduct) {
      return notFound();
    }

    const updateData = pick(body, UPDATABLE_FIELDS);

    // Keep the main image and the images array consistent
    if (Array.isArray(images)) {
      if (images.length > 0) {
        updateData.image = image || images[0];
        updateData.images = images;
      } else {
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
      updateData.images = [image];
    }

    if (updateData.images !== undefined && !Array.isArray(updateData.images)) {
      updateData.images = [updateData.images];
    }

    // Coerce numeric fields coming from form inputs
    if (updateData.mainPrice !== undefined) updateData.mainPrice = Number(updateData.mainPrice);
    if (updateData.discountPrice !== undefined) {
      updateData.discountPrice = updateData.discountPrice ? Number(updateData.discountPrice) : null;
    }
    if (updateData.variants !== undefined) {
      updateData.variants = normalizeVariants(updateData.variants);
      if (updateData.variants.length > 0) {
        updateData.weightOptions = updateData.variants.map((v) => v.label);
      }
    }
    if (updateData.slug !== undefined) {
      try {
        updateData.slug = slugForSave(updateData.slug);
      } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
    }
    if (updateData.rating !== undefined) updateData.rating = Number(updateData.rating) || 0;
    if (updateData.reviews !== undefined) updateData.reviews = Number(updateData.reviews) || 0;

    const product = await prisma.product.update({ where: { id }, data: updateData });

    return NextResponse.json({ success: true, product: serializeProduct(product) });
  } catch (error) {
    if (isSlugTaken(error)) {
      return NextResponse.json({ error: SLUG_TAKEN }, { status: 400 });
    }
    console.error("Error updating product:", error);
    return NextResponse.json(
      { error: "Failed to update product", details: error.message },
      { status: 500 }
    );
  }
}

// DELETE - Delete product
export async function DELETE(request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const id = parseId((await params).id);
    const { count } = id
      ? await prisma.product.deleteMany({ where: { id } })
      : { count: 0 };

    if (count === 0) {
      return notFound();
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
