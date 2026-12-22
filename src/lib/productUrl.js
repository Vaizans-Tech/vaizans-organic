// Product page links: /products/<slug>, or /products/<id> for a product
// without a slug (that address then redirects to the slug when one is set).

// Turn admin input into a URL name: "Khejur Patali Gur" -> "khejur-patali-gur".
// Returns "" when nothing usable is left (Bangla only, symbols only, ...).
export function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export const productHref = (product) =>
  `/products/${product.slug || product._id || product.id}`;

export const isProductPath = (pathname) => Boolean(pathname?.startsWith("/products/"));

// Slug the admin typed, ready to save: null when left empty.
// Throws for a slug made only of digits, since /products/12 means product id 12.
export function slugForSave(value) {
  const slug = slugify(value);
  if (!slug) return null;
  if (/^\d+$/.test(slug)) {
    throw new Error("URL নামে শুধু সংখ্যা রাখা যাবে না, ইংরেজি অক্ষর দিন");
  }
  return slug;
}

// Error response text for a slug another product already uses (Prisma P2002)
export const isSlugTaken = (error) =>
  error?.code === "P2002" && String(error?.meta?.target || "").includes("slug");
export const SLUG_TAKEN = "এই URL নাম অন্য একটি পণ্যে আছে, আরেকটি দিন";
