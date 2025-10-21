"use client";

import { useState } from "react";

interface FiltersProps {
  onFilterChange: (filters: Record<string, any>) => void;
}

export default function PropertyFilters({ onFilterChange }: FiltersProps) {
  const [beds, setBeds] = useState("");
  const [priceRange, setPriceRange] = useState([0, 1000000]);

  const handleApply = () => {
    onFilterChange({ beds, priceRange });
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-sm space-y-4">
      <div>
        <label className="block font-semibold mb-1">Bedrooms</label>
        <select
          value={beds}
          onChange={(e) => setBeds(e.target.value)}
          className="w-full border border-gray-300 rounded px-2 py-1"
        >
          <option value="">Any</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
        </select>
      </div>

      <div>
        <label className="block font-semibold mb-1">Price Range (AED)</label>
        <input
          type="range"
          min={0}
          max={5000000}
          step={50000}
          value={priceRange[1]}
          onChange={(e) =>
            setPriceRange([0, Number(e.target.value)])
          }
          className="w-full"
        />
        <div className="text-sm text-gray-600 mt-1">
          Up to {priceRange[1].toLocaleString()}
        </div>
      </div>

      <button
        onClick={handleApply}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
      >
        Apply
      </button>
    </div>
  );
}
