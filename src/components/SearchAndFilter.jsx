"use client";
import { Search, ArrowUpDown } from "lucide-react";

export default function SearchAndFilter({
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  searchPlaceholder = "Search by Order ID, Customer Name, or Phone...",
  sortOptions = [
    { value: "newest", label: "Sort: Newest First" },
    { value: "oldest", label: "Sort: Oldest First" },
    { value: "amount-high", label: "Sort: Amount (High to Low)" },
    { value: "amount-low", label: "Sort: Amount (Low to High)" },
    { value: "name", label: "Sort: Customer Name (A-Z)" },
  ],
  className = "",
}) {
  return (
    <div className={`bg-white rounded-xl shadow-md border border-gray-200 p-4 mb-6 ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Search */}
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 placeholder:text-gray-400"
          />
        </div>

        {/* Sort */}
        <div className="relative">
          <ArrowUpDown
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none bg-white text-gray-900"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

