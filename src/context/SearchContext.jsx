"use client";

import { createContext, useContext, useState } from "react";

// Shares the home page search text between the top search bar and the products list
const SearchContext = createContext({ searchQuery: "", setSearchQuery: () => {} });

export function SearchProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <SearchContext.Provider value={{ searchQuery, setSearchQuery }}>
      {children}
    </SearchContext.Provider>
  );
}

export const useSearch = () => useContext(SearchContext);
