import { PrismaClient } from "@prisma/client";

// Reuse one client across hot reloads in development
const globalForPrisma = globalThis;

const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;

// Parse a route id param into an integer (null if invalid)
export function parseId(id) {
  const n = Number.parseInt(id, 10);
  return Number.isInteger(n) && n > 0 && String(n) === String(id) ? n : null;
}

// Pick only allowed keys from an object (drops undefined values)
export function pick(obj, keys) {
  const out = {};
  for (const key of keys) {
    if (obj[key] !== undefined) out[key] = obj[key];
  }
  return out;
}

// The frontend was built against MongoDB and reads `_id`, so every record
// is returned with both `_id` and `id`.

export function serializeCategory(category) {
  return category && { _id: category.id, ...category };
}

export function serializeProduct(product) {
  if (!product) return product;
  const images =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product.image
      ? [product.image]
      : [];
  return { _id: product.id, ...product, images };
}

export function serializeOrder(order) {
  if (!order) return order;
  const {
    fullName,
    phone,
    email,
    address,
    city,
    district,
    postalCode,
    deliveryInstructions,
    items = [],
    ...rest
  } = order;
  return {
    _id: order.id,
    ...rest,
    customerInfo: {
      fullName,
      phone,
      email,
      address,
      city,
      district,
      postalCode,
      deliveryInstructions,
    },
    items: items.map(({ orderId, ...item }) => ({ _id: item.id, ...item })),
  };
}
