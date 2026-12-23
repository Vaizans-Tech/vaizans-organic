// Delivery charge rules. Used by the cart, the order form and the orders API,
// so the customer always sees the same charge the server stores.

export const DELIVERY = {
  inside: 60, // inside Dhaka district
  outside: 120, // rest of the country
  freeThreshold: 1800, // free delivery inside Dhaka from this subtotal
};

// The order form stores the district in English ("Dhaka", "Gazipur", ...)
export function zoneForDistrict(district) {
  return String(district || "").trim().toLowerCase() === "dhaka" ? "inside" : "outside";
}

export function isFreeDelivery(subtotal, zone) {
  return zone === "inside" && subtotal >= DELIVERY.freeThreshold;
}

export function deliveryCharge(subtotal, zone) {
  if (subtotal <= 0) return 0;
  if (isFreeDelivery(subtotal, zone)) return 0;
  return zone === "inside" ? DELIVERY.inside : DELIVERY.outside;
}

export const taka = (n) => `৳${Number(n || 0).toLocaleString("en-US")}`;
