"use client";

import { Property } from "models/types";

interface Filters {
  beds?: string;
  baths?: string;
  priceRange?: [number, number];
  status?: "all" | "sale" | "rent";
  amenities?: string[];
}

interface EnhancedPropertyFiltersProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
  onClearAll: () => void;
  allProperties: Property[];
}

export default function EnhancedPropertyFilters({
  filters,
  onFilterChange,
  onClearAll,
  allProperties,
}: EnhancedPropertyFiltersProps) {
  // Extract all unique amenities from properties
  const allAmenities = Array.from(
    new Set(allProperties.flatMap((p) => p.amenities || []))
  ).sort();

  const updateFilter = (key: keyof Filters, value: any) => {
    onFilterChange({
      ...filters,
      [key]: value,
    });
  };

  const toggleAmenity = (amenity: string) => {
    const currentAmenities = filters.amenities || [];
    const newAmenities = currentAmenities.includes(amenity)
      ? currentAmenities.filter((a) => a !== amenity)
      : [...currentAmenities, amenity];

    updateFilter("amenities", newAmenities);
  };

  const hasActiveFilters =
    filters.beds ||
    filters.baths ||
    filters.status !== "all" ||
    (filters.amenities?.length || 0) > 0 ||
    (filters.priceRange?.[1] || 20000000) < 20000000;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={onClearAll}
            className="text-sm text-blue-600 hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Property Status */}
      <div>
        <label className="block font-semibold mb-2 text-sm">Property For</label>
        <div className="grid grid-cols-3 gap-2">
          {(["all", "sale", "rent"] as const).map((status) => (
            <button
              key={status}
              onClick={() => updateFilter("status", status)}
              className={`py-2 px-3 text-sm rounded-lg border transition ${
                filters.status === status
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white border-gray-300 hover:border-blue-300"
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="block font-semibold mb-2 text-sm">
          Price Range (AED)
        </label>
        <input
          type="range"
          min={0}
          max={20000000}
          step={500000}
          value={filters.priceRange?.[1] || 20000000}
          onChange={(e) =>
            updateFilter("priceRange", [0, Number(e.target.value)])
          }
          className="w-full accent-blue-600"
        />
        <div className="flex justify-between text-sm text-gray-600 mt-1">
          <span>0</span>
          <span className="font-medium">
            {((filters.priceRange?.[1] || 20000000) / 1000000).toFixed(1)}M AED
          </span>
        </div>
      </div>

      {/* Bedrooms */}
      <div>
        <label className="block font-semibold mb-2 text-sm">Bedrooms</label>
        <div className="grid grid-cols-5 gap-2">
          {["", "1", "2", "3", "4", "5"].map((bed) => (
            <button
              key={bed || "any"}
              onClick={() => updateFilter("beds", bed)}
              className={`py-2 px-2 text-sm rounded-lg border transition ${
                filters.beds === bed
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white border-gray-300 hover:border-blue-300"
              }`}
            >
              {bed ? `${bed}+` : "Any"}
            </button>
          ))}
        </div>
      </div>

      {/* Bathrooms */}
      <div>
        <label className="block font-semibold mb-2 text-sm">Bathrooms</label>
        <div className="grid grid-cols-5 gap-2">
          {["", "1", "2", "3", "4", "5"].map((bath) => (
            <button
              key={bath || "any"}
              onClick={() => updateFilter("baths", bath)}
              className={`py-2 px-2 text-sm rounded-lg border transition ${
                filters.baths === bath
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white border-gray-300 hover:border-blue-300"
              }`}
            >
              {bath ? `${bath}+` : "Any"}
            </button>
          ))}
        </div>
      </div>

      {/* Amenities */}
      {allAmenities.length > 0 && (
        <div>
          <label className="block font-semibold mb-2 text-sm">Amenities</label>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {allAmenities.map((amenity) => (
              <label
                key={amenity}
                className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded"
              >
                <input
                  type="checkbox"
                  checked={filters.amenities?.includes(amenity) || false}
                  onChange={() => toggleAmenity(amenity)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-sm">{amenity}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Summary */}
      {hasActiveFilters && (
        <div className="pt-4 border-t">
          <div className="text-xs text-gray-600 space-y-1">
            {filters.beds && <div>• {filters.beds}+ Bedrooms</div>}
            {filters.baths && <div>• {filters.baths}+ Bathrooms</div>}
            {filters.status !== "all" && <div>• For {filters.status}</div>}
            {(filters.amenities?.length || 0) > 0 && (
              <div>• {filters.amenities?.length} Amenities selected</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
