export interface Property {
  id: string;
  slug: string; // URL-friendly string for property detail page
  title: string;
  description?: string;
  price: number; // in AED
  bedrooms: number;
  bathrooms: number;
  area: number; // in sqft or m²
  areas: string[];
  images?: string[]; // array of image URLs
  location: {
    lat: number;
    lng: number;
    address?: string;
  };
  agentId?: string; // optional reference to Agent
  amenities?: string[]; // e.g., ["Pool", "Gym", "Parking"]
  status?: "sale" | "rent"; // sale or rent
  featured?: boolean; // highlight on home page
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
}

export interface Agent {
  id: string;
  name: string;
  bio?: string;
  photo?: string;
  phone?: string;
  email?: string;
  areas?: string[]; // areas the agent covers
  social?: Record<string, string>; // e.g., { linkedin: "", instagram: "" }
}

export interface NewsItem {
  slug: string; // unique URL-friendly identifier
  title: string; // news headline
  content: string; // full article content
  publishedAt?: string; // ISO date string, optional
  author?: string; // optional author name
  image?: string; // optional featured image URL
}

export interface HeroSlide {
  type: "search" | "promo" | "agent" | "news";
  title: string;
  subtitle: string;
  image: string;
  showSearch?: boolean;
  badge?: string;
  cta?: {
    text: string;
    link: string;
  };
  icon?: React.ReactNode;
  iconType?: string;
}

export interface HeroCarouselProps {
  onSearch: ({ text, area }: { text: string; area: string }) => void;
  searchQuery: string;
  areaQuery: string;
  areas: string[];
  slides?: HeroSlide[];
}
