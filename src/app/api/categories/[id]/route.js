import { requireAdmin } from "@/lib/auth";
import { NextResponse } from "next/server";
import prisma, { parseId, pick, serializeCategory } from "@/lib/prisma";

const UPDATABLE_FIELDS = ["name", "description", "icon", "isActive", "order"];

const notFound = () =>
  NextResponse.json({ error: "Category not found" }, { status: 404 });

// GET - Fetch single category
export async function GET(request, { params }) {
  try {
    const id = parseId((await params).id);
    const category = id && (await prisma.category.findUnique({ where: { id } }));

    if (!category) {
      return notFound();
    }

    return NextResponse.json({ success: true, category: serializeCategory(category) });
  } catch (error) {
    console.error("Error fetching category:", error);
    return NextResponse.json(
      { error: "Failed to fetch category", details: error.message },
      { status: 500 }
    );
  }
}

// PATCH - Update category
export async function PATCH(request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const id = parseId((await params).id);
    if (!id || !(await prisma.category.findUnique({ where: { id } }))) {
      return notFound();
    }

    const body = await request.json();
    const data = pick(body, UPDATABLE_FIELDS);
    if (data.order !== undefined) data.order = Number(data.order) || 0;

    // If name is being updated, check for duplicates
    if (data.name) {
      const existingCategory = await prisma.category.findFirst({
        where: { name: data.name, NOT: { id } },
      });
      if (existingCategory) {
        return NextResponse.json(
          { error: "Category with this name already exists" },
          { status: 400 }
        );
      }
    }

    const category = await prisma.category.update({ where: { id }, data });

    return NextResponse.json({ success: true, category: serializeCategory(category) });
  } catch (error) {
    console.error("Error updating category:", error);
    return NextResponse.json(
      { error: "Failed to update category", details: error.message },
      { status: 500 }
    );
  }
}

// DELETE - Delete category
export async function DELETE(request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const id = parseId((await params).id);
    const { count } = id
      ? await prisma.category.deleteMany({ where: { id } })
      : { count: 0 };

    if (count === 0) {
      return notFound();
    }

    return NextResponse.json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting category:", error);
    return NextResponse.json(
      { error: "Failed to delete category", details: error.message },
      { status: 500 }
    );
  }
}
