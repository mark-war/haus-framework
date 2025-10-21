import { Property } from "models/types";
import { fetchData } from "lib/api";

const mockProperties: Property[] = [
  {
    id: "1",
    slug: "luxury-villa-dubai-marina",
    title: "Luxury Villa in Dubai Marina",
    price: 4500000,
    bedrooms: 5,
    bathrooms: 4,
    area: 4500,
    areas: ["Dubai Marina"],
    images: ["/placeholder.jpg"],
    location: { lat: 25.0773, lng: 55.1417, address: "Dubai Marina" },
    amenities: ["Pool", "Gym", "Parking"],
    status: "sale",
    featured: false,
  },
  {
    id: "2",
    slug: "modern-apartment-downtown",
    title: "Modern Apartment Downtown",
    price: 2200000,
    bedrooms: 3,
    bathrooms: 2,
    area: 1800,
    areas: ["Downtown Dubai"],
    images: ["/placeholder.jpg"],
    location: { lat: 25.2048, lng: 55.2708, address: "Downtown Dubai" },
    amenities: ["Gym", "Parking"],
    status: "sale",
    featured: false,
  },
  {
    id: "3",
    slug: "cozy-studio-dubai-hills",
    title: "Cozy Studio Dubai Hills",
    price: 850000,
    bedrooms: 1,
    bathrooms: 1,
    area: 600,
    areas: ["Dubai Hills Estate"],
    images: ["/placeholder.jpg"],
    location: { lat: 25.1015, lng: 55.188, address: "Dubai Hills Estate" },
    amenities: ["Parking"],
    status: "rent",
    featured: false,
  },
  {
    id: "4",
    slug: "luxury-villa-palm",
    title: "Luxury Villa in Palm Jumeirah",
    description: "Stunning beachfront villa with panoramic sea views",
    price: 15000000,
    bedrooms: 5,
    bathrooms: 6,
    area: 8500,
    areas: ["Palm Jumeirah, Dubai"],
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
    ],
    location: { lat: 25.1124, lng: 55.139, address: "Palm Jumeirah, Dubai" },
    amenities: ["Pool", "Gym", "Beach Access", "Parking", "Garden"],
    status: "sale" as const,
    featured: true,
  },
  {
    id: "5",
    slug: "modern-apt-marina",
    title: "Modern Apartment in Dubai Marina",
    description: "Contemporary 2-bedroom apartment with marina views",
    price: 2500000,
    bedrooms: 2,
    bathrooms: 2,
    area: 1450,
    areas: ["Dubai Marina"],
    images: ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800"],
    location: { lat: 25.0772, lng: 55.1391, address: "Dubai Marina" },
    amenities: ["Pool", "Gym", "Parking", "Concierge"],
    status: "sale" as const,
    featured: false,
  },
  {
    id: "6",
    slug: "penthouse-downtown",
    title: "Penthouse in Downtown Dubai",
    description: "Exclusive penthouse with Burj Khalifa views",
    price: 12000000,
    bedrooms: 4,
    bathrooms: 5,
    area: 4200,
    areas: ["Downtown Dubai"],
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    ],
    location: { lat: 25.1972, lng: 55.2744, address: "Downtown Dubai" },
    amenities: ["Pool", "Gym", "Spa", "Parking", "Security"],
    status: "sale" as const,
    featured: true,
  },
  {
    id: "7",
    slug: "townhouse-arabian",
    title: "Townhouse in Arabian Ranches",
    description: "Family-friendly townhouse in gated community",
    price: 3200000,
    bedrooms: 3,
    bathrooms: 4,
    area: 2800,
    areas: ["Arabian Ranches"],
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
    ],
    location: { lat: 25.051, lng: 55.2708, address: "Arabian Ranches" },
    amenities: ["Pool", "Garden", "Parking", "Community Center"],
    status: "sale" as const,
    featured: false,
  },
];

export const getAreas = (): string[] => {
  const areasSet = new Set<string>();
  mockProperties.forEach((p) => {
    if (p.areas) {
      p.areas.forEach((a) => areasSet.add(a));
    }
  });
  return Array.from(areasSet);
};

export const getProperties = async (): Promise<{ items: Property[] }> => {
  try {
    // Uncomment to use real API
    // return await fetchData<{ items: Property[] }>("/properties");

    // Fallback to mock
    return { items: mockProperties };
  } catch (err) {
    console.error("Error fetching properties:", err);
    return { items: mockProperties };
  }
};

export const getPropertyBySlug = async (
  slug: string
): Promise<Property | null> => {
  const { items } = await getProperties();
  return items.find((p) => p.slug === slug) || null;
};
