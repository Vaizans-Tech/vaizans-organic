import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// Keep only the last 11 digits so "+8801XXXXXXXXX" and "01XXXXXXXXX" match
function normalizePhone(phone = "") {
  return String(phone).replace(/\D/g, "").slice(-11);
}

// GET /api/orders/track?orderNumber=ORD-...&phone=01XXXXXXXXX
// Public: both the order number and the phone must match.
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const orderNumber = (searchParams.get("orderNumber") || "").trim().toUpperCase();
  const phone = normalizePhone(searchParams.get("phone"));

  if (!orderNumber || phone.length < 11) {
    return NextResponse.json(
      { success: false, error: "অর্ডার নম্বর ও সঠিক মোবাইল নম্বর দিন" },
      { status: 400 }
    );
  }

  try {
    const order = await prisma.order.findUnique({
      where: { orderNumber },
      include: { items: true },
    });

    if (!order || order.isDeleted || normalizePhone(order.phone) !== phone) {
      return NextResponse.json(
        { success: false, error: "এই তথ্য দিয়ে কোনো অর্ডার পাওয়া যায়নি" },
        { status: 404 }
      );
    }

    // Return only what the customer needs, no address details
    return NextResponse.json({
      success: true,
      order: {
        orderNumber: order.orderNumber,
        status: order.status,
        orderDate: order.orderDate,
        totalAmount: order.totalAmount,
        deliveryCharge: order.deliveryCharge,
        items: order.items.map((i) => ({
          name: i.name,
          variant: i.variant,
          quantity: i.quantity,
          total: i.total,
        })),
      },
    });
  } catch (error) {
    console.error("Track order error:", error);
    return NextResponse.json(
      { success: false, error: "সার্ভারে সমস্যা হয়েছে, আবার চেষ্টা করুন" },
      { status: 500 }
    );
  }
}
