"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { Property } from "models/types";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";

// Fix default marker icon issue with Leaflet + Webpack/Next.js
if (typeof window !== "undefined") {
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: "/leaflet/marker-icon-2x.png",
    iconUrl: "/leaflet/marker-icon.png",
    shadowUrl: "/leaflet/marker-shadow.png",
  });
}

// Custom marker with price
const createPriceIcon = (price: number, isSelected: boolean) => {
  const priceText =
    price >= 1000000
      ? `$${(price / 1000000).toFixed(1)}M`
      : `$${(price / 1000).toFixed(0)}K`;

  return L.divIcon({
    className: "custom-price-marker",
    html: `
      <div class="flex flex-col items-center">
        <div class="${
          isSelected ? "bg-blue-700 ring-4 ring-blue-300" : "bg-blue-600"
        } text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg hover:bg-blue-700 transition whitespace-nowrap">
          ${priceText}
        </div>
        <div class="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-blue-600"></div>
      </div>
    `,
    iconSize: [60, 40],
    iconAnchor: [30, 40],
  });
};

// Component to handle map centering when selected property changes
function MapController({
  selectedProperty,
}: {
  selectedProperty: Property | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (selectedProperty) {
      map.flyTo(
        [selectedProperty.location.lat, selectedProperty.location.lng],
        14,
        {
          duration: 1,
        }
      );
    }
  }, [selectedProperty, map]);

  return null;
}

interface MapProps {
  properties: Property[];
  selectedProperty?: Property | null;
  onPropertySelect?: (property: Property) => void;
}

export default function Map({
  properties,
  selectedProperty,
  onPropertySelect,
}: MapProps) {
  // Calculate center based on all properties
  const center =
    properties.length > 0
      ? {
          lat:
            properties.reduce((sum, p) => sum + p.location.lat, 0) /
            properties.length,
          lng:
            properties.reduce((sum, p) => sum + p.location.lng, 0) /
            properties.length,
        }
      : { lat: 25.1124, lng: 55.139 }; // Dubai default

  const zoom = properties.length > 0 ? 12 : 11;

  return (
    <MapContainer
      center={[center.lat, center.lng]}
      zoom={zoom}
      className="h-full w-full z-0"
      scrollWheelZoom={true}
      style={{ height: "100%", width: "100%", minHeight: "500px" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />

      {properties.map((property) => {
        const isSelected = selectedProperty?.id === property.id;

        return (
          <Marker
            key={property.id}
            position={[property.location.lat, property.location.lng]}
            icon={createPriceIcon(property.price, isSelected)}
            eventHandlers={{
              click: () => {
                if (onPropertySelect) {
                  onPropertySelect(property);
                }
              },
            }}
          >
            <Popup>
              <div className="text-sm">
                <h3 className="font-bold mb-1">{property.title}</h3>
                <p className="text-gray-600 text-xs mb-1">
                  {property.location.address}
                </p>
                <p className="text-blue-600 font-bold">
                  $
                  {property.price >= 1000000
                    ? `${(property.price / 1000000).toFixed(2)}M`
                    : property.price.toLocaleString()}{" "}
                  AED
                </p>
                <div className="text-xs text-gray-500 mt-1">
                  {property.bedrooms} beds • {property.bathrooms} baths •{" "}
                  {property.area} sqft
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}

      {selectedProperty && (
        <MapController selectedProperty={selectedProperty} />
      )}
    </MapContainer>
  );
}
