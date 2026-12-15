// Weight variants and their prices.
//
// A product either has `variants` ([{ label, price }]) with a price per weight,
// or none, in which case it sells at one price (discountPrice || mainPrice).
// The "front" price on cards stays discountPrice || mainPrice.

export function basePrice(product) {
  return Number(product?.discountPrice) || Number(product?.mainPrice) || 0;
}

// Clean up a variants value coming from the DB or a form
export function normalizeVariants(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((v) => ({
      label: String(v?.label ?? "").trim(),
      price: Number(v?.price),
    }))
    .filter((v) => v.label && Number.isFinite(v.price) && v.price > 0);
}

// The list of weights a customer can pick, each with its price
export function getVariants(product) {
  const variants = normalizeVariants(product?.variants);
  if (variants.length > 0) return variants;

  // Legacy products: one price, labelled with the first weight option
  const label =
    (Array.isArray(product?.weightOptions) && product.weightOptions[0]) ||
    "1 কেজি";
  return [{ label, price: basePrice(product) }];
}

// The variant selected by default: the one sold at the front price,
// otherwise the first one
export function getDefaultVariant(product) {
  const variants = getVariants(product);
  const front = basePrice(product);
  return variants.find((v) => v.price === front) || variants[0];
}

// Price for a weight label, or null if the product does not sell that weight
export function priceForVariant(product, label) {
  const variants = normalizeVariants(product?.variants);
  if (variants.length === 0) return basePrice(product);
  const match = variants.find((v) => v.label === label);
  return match ? match.price : null;
}
