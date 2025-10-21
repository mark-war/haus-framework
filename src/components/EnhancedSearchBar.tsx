"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

interface EnhancedSearchBarProps {
  searchQuery: string;
  areaQuery: string;
  onSearch: (query: { text: string; area: string }) => void;
  areas?: string[];
}

export default function EnhancedSearchBar({
  searchQuery,
  areaQuery,
  onSearch,
  areas = [],
}: EnhancedSearchBarProps) {
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [selectedArea, setSelectedArea] = useState(areaQuery);

  useEffect(() => {
    setLocalQuery(searchQuery);
    setSelectedArea(areaQuery);
  }, [searchQuery, areaQuery]);

  const handleSubmit = () => {
    onSearch({ text: localQuery, area: selectedArea });
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setLocalQuery(e.target.value);
  };

  const handleAreaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    e.preventDefault();
    console.log("selected area: ", e.target.value);
    setSelectedArea(e.target.value);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleClearFilters = () => {
    setLocalQuery("");
    setSelectedArea("");
  };

  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <div className="relative flex-1 border-b md:border-b-0 md:border-r border-gray-200">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search by location, property name..."
              value={localQuery}
              onChange={handleTextChange}
              onKeyDown={handleKeyPress}
              className="w-full pl-12 pr-4 py-4 md:py-5 text-gray-800 placeholder-gray-400 focus:outline-none"
            />
          </div>

          <div className="relative border-b md:border-b-0 md:border-r border-gray-200">
            <select
              value={selectedArea}
              onChange={handleAreaChange}
              className="w-full md:w-64 px-4 py-4 md:py-5 text-gray-800 focus:outline-none appearance-none bg-white cursor-pointer"
            >
              <option value="">All Areas</option>
              {areas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
            <svg
              className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>

          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-8 py-4 md:py-5 font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <Search size={20} />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>
      </div>
    </div>
  );
}
