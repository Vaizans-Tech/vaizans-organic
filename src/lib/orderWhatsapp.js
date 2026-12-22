// Ready-made WhatsApp messages from the shop to a customer about their order.
// The admin taps a button in the dashboard, WhatsApp opens with the message
// filled in, and the admin presses Send. No API account or cost involved.
import { siteConfig } from "@/lib/siteConfig";
import { taka } from "@/lib/delivery";

// Customer phone as a wa.me number (8801XXXXXXXXX), or "" if it is not a
// Bangladeshi mobile number. Older orders may have spaces, dashes or +88.
export function customerWaNumber(phone) {
  const digits = String(phone || "").replace(/\D/g, "").replace(/^88/, "");
  return /^01[3-9]\d{8}$/.test(digits) ? `88${digits}` : "";
}

function itemLines(order) {
  return (order.items || [])
    .map((i) => `• ${i.name}${i.variant ? ` (${i.variant})` : ""} × ${i.quantity} = ${taka(i.total)}`)
    .join("\n");
}

// Message text for the order's current status
export function orderMessage(order) {
  const name = order.customerInfo?.fullName || "";
  const no = order.orderNumber;
  const track = `${siteConfig.url}/track-order`;

  if (order.status === "shipped") {
    return [
      `আসসালামু আলাইকুম ${name},`,
      `আপনার অর্ডার (${no}) পাঠানো হয়েছে, শীঘ্রই পৌঁছে যাবে।`,
      `পণ্য হাতে পেয়ে ${taka(order.totalAmount)} পরিশোধ করবেন।`,
      ``,
      `অর্ডার ট্র্যাক: ${track}`,
      `— ${siteConfig.name}`,
    ].join("\n");
  }

  if (order.status === "delivered") {
    return [
      `আসসালামু আলাইকুম ${name},`,
      `${siteConfig.name} থেকে কেনাকাটার জন্য ধন্যবাদ! আশা করি পণ্য ভালো লেগেছে।`,
      siteConfig.facebook
        ? `সময় পেলে আমাদের Facebook পেজে একটা রিভিউ দিলে খুব খুশি হব: ${siteConfig.facebook}`
        : `আপনার মতামত জানালে খুব খুশি হব।`,
    ].join("\n");
  }

  // pending / confirmed / processing: confirm the order details
  const ci = order.customerInfo || {};
  const charge = Number(order.deliveryCharge) || 0;
  return [
    `আসসালামু আলাইকুম ${name},`,
    `${siteConfig.name} এ অর্ডার করার জন্য ধন্যবাদ।`,
    ``,
    `অর্ডার নম্বর: ${no}`,
    itemLines(order),
    `ডেলিভারি চার্জ: ${charge > 0 ? taka(charge) : "ফ্রি"}`,
    `সর্বমোট: ${taka(order.totalAmount)} (ক্যাশ অন ডেলিভারি)`,
    ``,
    `ঠিকানা: ${[ci.address, ci.district].filter(Boolean).join(", ")}`,
    ``,
    `সব ঠিক থাকলে "জি" লিখে কনফার্ম করুন। কিছু বদলাতে চাইলে এখানেই জানান।`,
    `অর্ডার ট্র্যাক: ${track}`,
  ].join("\n");
}

// Button label for the order's current status
export function orderMessageLabel(status) {
  if (status === "shipped") return "পাঠানোর খবর দিন";
  if (status === "delivered") return "ধন্যবাদ জানান";
  return "WhatsApp এ কনফার্ম";
}

// wa.me link to the customer, or "" when there is nothing to send
export function orderWhatsappLink(order) {
  const number = customerWaNumber(order?.customerInfo?.phone);
  if (!number || order.status === "cancelled") return "";
  return `https://wa.me/${number}?text=${encodeURIComponent(orderMessage(order))}`;
}
