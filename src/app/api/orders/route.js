import { NextResponse } from "next/server";
import prisma, { serializeOrder } from "@/lib/prisma";

// Generate unique order number
function generateOrderNumber() {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ORD-${timestamp}-${random}`;
}

// POST - Create new order
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      customerInfo,
      items,
      totalAmount,
      totalItems,
      paymentMethod = "cash_on_delivery",
    } = body;

    // Validate required fields
    if (!customerInfo) {
      return NextResponse.json(
        { success: false, error: "Customer information is required" },
        { status: 400 }
      );
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, error: "Order items are required" },
        { status: 400 }
      );
    }

    if (!totalAmount || totalAmount <= 0) {
      return NextResponse.json(
        { success: false, error: "Total amount must be greater than 0" },
        { status: 400 }
      );
    }

    if (!totalItems || totalItems <= 0) {
      return NextResponse.json(
        { success: false, error: "Total items must be greater than 0" },
        { status: 400 }
      );
    }

    // Validate customer info fields
    if (!customerInfo.fullName || !customerInfo.phone || !customerInfo.address || !customerInfo.city || !customerInfo.district) {
      return NextResponse.json(
        { success: false, error: "All required customer fields must be filled" },
        { status: 400 }
      );
    }

    // Validate items structure
    for (const item of items) {
      if (!item.productId && item.productId !== 0) {
        return NextResponse.json(
          { success: false, error: "Each item must have a productId" },
          { status: 400 }
        );
      }
      if (!item.name) {
        return NextResponse.json(
          { success: false, error: "Each item must have a name" },
          { status: 400 }
        );
      }
      if (!item.quantity || item.quantity <= 0) {
        return NextResponse.json(
          { success: false, error: "Each item must have a valid quantity" },
          { status: 400 }
        );
      }
      if (!item.price || item.price < 0) {
        return NextResponse.json(
          { success: false, error: "Each item must have a valid price" },
          { status: 400 }
        );
      }
    }

    // Create order with its items in one transaction
    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        fullName: customerInfo.fullName,
        phone: customerInfo.phone,
        email: customerInfo.email || "",
        address: customerInfo.address,
        city: customerInfo.city,
        district: customerInfo.district,
        postalCode: customerInfo.postalCode || "",
        deliveryInstructions: customerInfo.deliveryInstructions || "",
        totalAmount: Number(totalAmount),
        totalItems: Number(totalItems),
        paymentMethod,
        status: "pending",
        items: {
          create: items.map((item) => ({
            productId: Number.parseInt(item.productId, 10) || 0,
            name: item.name,
            quantity: Number(item.quantity),
            price: Number(item.price),
            total: Number(item.total) || Number(item.price) * Number(item.quantity),
            image: item.image || "",
            variant: item.variant || "1 কেজি",
          })),
        },
      },
      include: { items: true },
    });

    return NextResponse.json(
      {
        success: true,
        order: serializeOrder(order),
        message: "Order placed successfully",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create order", details: error.message },
      { status: 500 }
    );
  }
}

// GET - Fetch all orders (for dashboard)
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const limit = parseInt(searchParams.get("limit")) || 50;
    const page = parseInt(searchParams.get("page")) || 1;

    const where = {};
    if (status) {
      // Ensure status is lowercase to match enum values
      where.status = status.toLowerCase();
    }

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: { items: true },
        orderBy: { createdAt: "desc" },
        take: limit,
        skip: (page - 1) * limit,
      }),
      prisma.order.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      orders: orders.map(serializeOrder),
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders", details: error.message },
      { status: 500 }
    );
  }
}
