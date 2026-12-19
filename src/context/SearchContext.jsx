"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { useRouter } from "next/navigation";

// Shares the search text and the selected category between the header
// (search bar, category menu) and the products list on the home page.
const SearchContext = createContext(null);

export const ALL = "সকল";
export const OFFER = "অফার";

export function SearchProvider({ children }) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(ALL);

  // Go to the products list: scroll if it is on this page, else open the home page
  const goToProducts = useCallback(() => {
    const el = document.getElementById("products");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else router.push("/#products");
  }, [router]);

  const showCategory = useCallback(
    (category) => {
      setSelectedCategory(category);
      setSearchQuery("");
      goToProducts();
    },
    [goToProducts]
  );

  return (
    <SearchContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        showCategory,
        goToProducts,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export const useSearch = () => useContext(SearchContext);
