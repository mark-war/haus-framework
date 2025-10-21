"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Property } from "models/types";
import PropertyCard from "components/PropertyCard";
import EnhancedSearchBar from "components/EnhancedSearchBar";
import EnhancedPropertyFilters from "components/EnhancedPropertyFilters";
import { Grid3x3, SlidersHorizontal, X } from "lucide-react";
import dynamic from "next/dynamic";
import { getAreas } from "services/properties.service";
import { string } from "zod";

// Dynamically import Map to avoid SSR issues with Leaflet
const Map = dynamic(() => import("components/Map"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-gray-100 flex items-center justify-center rounded-lg">
      <p className="text-gray-500">Loading map...</p>
    </div>
  ),
});

// Map icon SVG component
function MapIconSVG({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 6L9 3L15 6L21 3V18L15 21L9 18L3 21V6Z" />
      <path d="M9 3V18" />
      <path d="M15 6V21" />
    </svg>
  );
}

interface Props {
  allProperties: Property[];
}

interface Filters {
  beds?: string;
  baths?: string;
  priceRange?: [number, number];
  status?: "all" | "sale" | "rent";
  amenities?: string[];
}

export default function PropertiesListing({ allProperties }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null
  );
  const areas = getAreas(); // returns array of strings
  areas.map((area) => (
    <option key={area} value={area}>
      {area}
    </option>
  ));
  // Filter states
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q"));
  const [selectedArea, setSelectedArea] = useState(searchParams.get("area"));
  const [filters, setFilters] = useState<Filters>({
    beds: "",
    baths: "",
    priceRange: [0, 20000000],
    status: "all",
    amenities: [],
  });

  useEffect(() => {
    const q = searchParams.get("q");
    const area = searchParams.get("area");
    console.log("params: ", q);
    console.log("params: ", area);
    if (q) setSearchQuery(q);
    if (area) setSelectedArea(area);
  }, [searchParams]);

  // Filter properties based on all criteria
  const filteredProperties = allProperties.filter((property) => {
    const query =
      typeof searchQuery === "string" ? searchQuery.toLowerCase() : "";
    // Search query filter
    const matchesSearch =
      !query ||
      property.title.toLowerCase().includes((query || "").toLowerCase()) ||
      property.location.address
        ?.toLowerCase()
        .includes((query || "").toLowerCase()) ||
      property.description?.toLowerCase().includes(query.toLowerCase());

    const matchesArea = !selectedArea || property.areas?.includes(selectedArea);

    // Price filter
    const matchesPrice =
      property.price >= (filters.priceRange?.[0] || 0) &&
      property.price <= (filters.priceRange?.[1] || Infinity);

    // Bedrooms filter
    const matchesBeds =
      !filters.beds || property.bedrooms >= Number(filters.beds);

    // Bathrooms filter
    const matchesBaths =
      !filters.baths || property.bathrooms >= Number(filters.baths);

    // Status filter
    const matchesStatus =
      filters.status === "all" || property.status === filters.status;

    // Amenities filter
    const matchesAmenities =
      !filters.amenities?.length ||
      filters.amenities.every((a) => property.amenities?.includes(a));

    return (
      matchesSearch &&
      matchesArea &&
      matchesPrice &&
      matchesBeds &&
      matchesBaths &&
      matchesStatus &&
      matchesAmenities
    );
  });

  const handleSearch = ({ text, area }: { text: string; area: string }) => {
    console.log("Searching with:", text, area);
    setSearchQuery(text);
    setSelectedArea(area);
  };

  const handleFilterChange = (newFilters: Filters) => {
    setFilters(newFilters);
  };

  const clearAllFilters = () => {
    const newUrl = window.location.pathname; // just the base path
    router.replace(newUrl); // removes all query parameters
    setSearchQuery("");
    setSelectedArea("");
    setFilters({
      beds: "",
      baths: "",
      priceRange: [0, 20000000],
      status: "all",
      amenities: [],
    });
  };
  console.log("filteredProperties: ", filteredProperties);
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Search and View Toggle */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search Bar */}
            <div className="flex-1 w-full">
              <EnhancedSearchBar
                searchQuery={searchQuery || ""}
                areaQuery={selectedArea || ""}
                onSearch={handleSearch}
                areas={areas}
              />
            </div>

            {/* Filter Button (Mobile) */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 w-full md:w-auto justify-center"
            >
              <SlidersHorizontal size={20} />
              Filters
              {(filters.beds ||
                filters.baths ||
                filters.status !== "all" ||
                (filters.amenities?.length || 0) > 0) && (
                <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                  Active
                </span>
              )}
            </button>

            {/* View Toggle */}
            <div className="flex gap-2 bg-gray-100 p-1 rounded-lg w-full md:w-auto">
              <button
                onClick={() => setViewMode("list")}
                className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-md transition ${
                  viewMode === "list" ? "bg-white shadow" : "hover:bg-gray-200"
                }`}
              >
                <Grid3x3 size={18} />
                <span className="hidden sm:inline">List</span>
              </button>
              <button
                onClick={() => setViewMode("map")}
                className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-md transition ${
                  viewMode === "map" ? "bg-white shadow" : "hover:bg-gray-200"
                }`}
              >
                <MapIconSVG size={18} />
                <span className="hidden sm:inline">Map</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Sidebar Filters */}
          <div
            className={`${
              showFilters
                ? "fixed inset-0 z-50 bg-white overflow-y-auto md:relative md:block"
                : "hidden md:block"
            } md:w-80 md:shrink-0`}
          >
            <div className="bg-white rounded-lg shadow-sm p-6">
              {/* Mobile Filter Header */}
              <div className="md:hidden flex items-center justify-between mb-4 pb-4 border-b">
                <h2 className="text-xl font-bold">Filters</h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <X size={24} />
                </button>
              </div>

              <EnhancedPropertyFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearAll={clearAllFilters}
                allProperties={allProperties}
              />

              {/* Apply Button (Mobile) */}
              <button
                onClick={() => setShowFilters(false)}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition mt-6"
              >
                Show {filteredProperties.length} Properties
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                {filteredProperties.length}{" "}
                {filteredProperties.length === 1 ? "property" : "properties"}{" "}
                found
              </p>
              {(searchQuery ||
                selectedArea ||
                filters.beds ||
                filters.baths ||
                filters.status !== "all" ||
                (filters.amenities?.length || 0) > 0) && (
                <button
                  onClick={clearAllFilters}
                  className="text-sm text-blue-600 hover:underline"
                >
                  Clear all filters
                </button>
              )}
            </div>

            {viewMode === "list" ? (
              /* List View */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[400px]">
                {filteredProperties.length > 0 ? (
                  filteredProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-12">
                    <p className="text-gray-500 text-lg mb-2">
                      No properties found matching your criteria.
                    </p>
                    <button
                      onClick={clearAllFilters}
                      className="text-blue-600 hover:underline"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Map View */
              <div className="relative h-[calc(100vh-200px)] rounded-lg overflow-hidden">
                <Map
                  properties={filteredProperties}
                  selectedProperty={selectedProperty}
                  onPropertySelect={setSelectedProperty}
                />

                {/* Property Card Overlay on Map */}
                {selectedProperty && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-[1000]">
                    <div className="bg-white rounded-lg shadow-xl overflow-hidden relative">
                      <button
                        onClick={() => setSelectedProperty(null)}
                        className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow-md hover:bg-gray-100 z-10"
                      >
                        <X size={20} />
                      </button>
                      <PropertyCard property={selectedProperty} compact />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
