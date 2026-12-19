"use client";

import { useEffect, useState } from "react";

// One shared request for the available products, used by the header search,
// the home page sections and the cart suggestions.
let cache = null;
let pending = null;

function loadProducts() {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = fetch("/api/products?status=available")
      .then((res) => res.json())
      .then((data) => {
        cache = data.success ? data.products : [];
        return cache;
      })
      .catch((error) => {
        console.error("Error loading products:", error);
        return [];
      })
      .finally(() => {
        pending = null;
      });
  }
  return pending;
}

export function useProducts() {
  const [products, setProducts] = useState(cache || []);
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    let alive = true;
    loadProducts().then((list) => {
      if (!alive) return;
      setProducts(list);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, []);

  return { products, loading };
}

// Display names and order for the storefront categories (DB names are short)
export const CATEGORY_LABELS = {
  "গুড়": "খেজুরের গুড়",
  "ঘি": "ঘি",
  "মধু": "ফুলের মধু",
  "তেল": "সরিষার তেল",
};

const CATEGORY_ORDER = ["গুড়", "ঘি", "মধু", "তেল"];

// Categories that have at least one product, gur first
export function categoriesFrom(products) {
  const names = [...new Set(products.map((p) => p.category).filter(Boolean))];
  const rank = (n) => {
    const i = CATEGORY_ORDER.indexOf(n);
    return i === -1 ? CATEGORY_ORDER.length : i;
  };
  return names
    .sort((a, b) => rank(a) - rank(b))
    .map((name) => {
      const items = products.filter((p) => p.category === name);
      return {
        name,
        label: CATEGORY_LABELS[name] || name,
        count: items.length,
        image: items[0]?.image,
      };
    });
}

export const isOnSale = (p) =>
  Number(p.discountPrice) > 0 && Number(p.mainPrice) > Number(p.discountPrice);
