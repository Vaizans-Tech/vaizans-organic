// Shared contact details and site info, used across components
export const siteConfig = {
  name: "Vaizans Organic",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  phone: "+880 1857-447556", // hotline, as shown on the site
  phoneTel: "+8801857447556", // for tel: links
  whatsappNumber: "8801886028011",
  facebook: "https://www.facebook.com/profile.php?id=61579273154496",
};

// Build a wa.me link with a prefilled message
export function whatsappLink(message = "") {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
