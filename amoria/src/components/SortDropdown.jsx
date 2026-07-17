"use client";

import { useSort } from "@/context/SortContext";

export default function SortDropdown() {
  const { sortBy, setSortBy } = useSort();

  return (
    <div className="flex justify-end mb-8">
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-purple-500"
      >
        <option value="default">Default</option>
        <option value="lowToHigh">Price: Low → High</option>
        <option value="highToLow">Price: High → Low</option>
        <option value="rating">Highest Rating</option>
      </select>
    </div>
  );
}