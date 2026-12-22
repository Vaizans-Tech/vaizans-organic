"use client";

import { useCallback, useEffect, useState } from "react";

// Wishlist kept in this browser only (there are no customer accounts).
// Every card on the page stays in sync through a window event.
const KEY = "wishlist";
const EVENT = "wishlist-change";

function read() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(list) ? list.map(String) : [];
  } catch {
    return [];
  }
}

export function useWishlist() {
  const [ids, setIds] = useState([]);

  useEffect(() => {
    setIds(read());
    const sync = () => setIds(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggle = useCallback((id) => {
    const key = String(id);
    const current = read();
    const next = current.includes(key)
      ? current.filter((x) => x !== key)
      : [...current, key];
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // Storage blocked: keep it for this page view only
    }
    setIds(next);
    window.dispatchEvent(new Event(EVENT));
    return next.includes(key);
  }, []);

  const has = useCallback((id) => ids.includes(String(id)), [ids]);

  return { ids, count: ids.length, has, toggle };
}
