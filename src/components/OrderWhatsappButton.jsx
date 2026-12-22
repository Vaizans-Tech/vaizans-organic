"use client";

import { FaWhatsapp } from "react-icons/fa";
import { orderMessageLabel, orderWhatsappLink } from "@/lib/orderWhatsapp";

// Dashboard button: opens WhatsApp to the customer with the order message
// for its current status filled in. Hidden for cancelled orders and numbers
// that are not Bangladeshi mobiles.
export default function OrderWhatsappButton({ order, compact = false }) {
  const href = orderWhatsappLink(order);
  if (!href) return null;
  const label = orderMessageLabel(order.status);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={label}
      aria-label={`${label}: ${order.customerInfo?.fullName || ""}`}
      className={`flex items-center justify-center gap-2 rounded-lg font-semibold text-white bg-[#25D366] hover:bg-[#1EBE5A] transition ${
        compact ? "w-10 h-10 flex-none" : "px-4 py-2"
      }`}
    >
      <FaWhatsapp size={20} />
      {!compact && <span>{label}</span>}
    </a>
  );
}
