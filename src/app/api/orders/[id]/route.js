import { requireAdmin } from "@/lib/auth";
import { NextResponse } from "next/server";
import prisma, { parseId, serializeOrder } from "@/lib/prisma";

const VALID_STATUSES = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

const notFound = () =>
  NextResponse.json({ error: "Order not found" }, { status: 404 });

// PATCH - Update order status
export async function PATCH(request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const id = parseId((await params).id);
    const { status } = await request.json();

    if (!status) {
      return NextResponse.json(
        { error: "Status is required" },
        { status: 400 }
      );
    }

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: "Invalid status" },
        { status: 400 }
      );
    }

    if (!id || !(await prisma.order.findUnique({ where: { id } }))) {
      return notFound();
    }

    const order = await prisma.order.update({
      where: { id },
      data: { status },
      include: { items: true },
    });

    return NextResponse.json({
      success: true,
      order: serializeOrder(order),
      message: "Order status updated successfully",
    });
  } catch (error) {
    console.error("Error updating order:", error);
    return NextResponse.json(
      { error: "Failed to update order", details: error.message },
      { status: 500 }
    );
  }
}

// GET - Get single order
export async function GET(request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const id = parseId((await params).id);
    const order =
      id && (await prisma.order.findUnique({ where: { id }, include: { items: true } }));

    if (!order) {
      return notFound();
    }

    return NextResponse.json({
      success: true,
      order: serializeOrder(order),
    });
  } catch (error) {
    console.error("Error fetching order:", error);
    return NextResponse.json(
      { error: "Failed to fetch order", details: error.message },
      { status: 500 }
    );
  }
}

// DELETE - Delete order (its items are removed by the cascade)
export async function DELETE(request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const id = parseId((await params).id);
    if (id) {
      await prisma.order.deleteMany({ where: { id } });
    }
    return NextResponse.json({ success: true, message: "Order deleted successfully" });
  } catch (error) {
    console.error("Error deleting order:", error);
    return NextResponse.json(
      { error: "Failed to delete order", details: error.message },
      { status: 500 }
    );
  }
}
