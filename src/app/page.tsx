"use client";

import HeroCarousel from "components/HeroCarousel";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getAreas, getProperties } from "services/properties.service";
import { Bed, Bath, Maximize, Tag, Award, Star } from "lucide-react";
import { Property } from "models/types";
import { HeroSlide } from "models/types";

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [areaQuery, setAreaQuery] = useState("");
  const [featuredProperties, setFeaturedProperties] = useState<Property[]>([]);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);
  const areas = getAreas();

  // Fetch hero slides from public folder
  useEffect(() => {
    const fetchHeroSlides = async () => {
      try {
        const response = await fetch("/heroSlides.json");
        const data = await response.json();

        // Map icon types to actual icon components
        const slidesWithIcons = data.slides.map((slide: any) => {
          let icon;
          switch (slide.iconType) {
            case "tag":
              icon = <Tag className="w-6 h-6" />;
              break;
            case "award":
              icon = <Award className="w-6 h-6" />;
              break;
            case "star":
              icon = <Star className="w-6 h-6" />;
              break;
            default:
              icon = undefined;
          }
          return {
            ...slide,
            icon,
          };
        });

        setHeroSlides(slidesWithIcons);
      } catch (error) {
        console.error("Failed to load hero slides:", error);
      }
    };

    fetchHeroSlides();
  }, []);

  // Fetch featured properties
  useEffect(() => {
    const fetchFeaturedProperties = async () => {
      const { items } = await getProperties();
      const featured = items.filter((property) => property.featured === true);
      setFeaturedProperties(featured);
    };

    fetchFeaturedProperties();
  }, []);

  const handleSearch = ({ text, area }: { text: string; area: string }) => {
    setSearchQuery(text);
    setAreaQuery(area);

    const params = new URLSearchParams();
    if (text) params.set("q", text);
    if (area) params.set("area", area);
    router.push(`/properties?${params.toString()}`);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-AE", {
      style: "currency",
      currency: "AED",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="relative">
      {/* Hero Carousel Section */}
      <HeroCarousel
        onSearch={handleSearch}
        searchQuery={searchQuery}
        areaQuery={areaQuery}
        areas={areas}
        slides={heroSlides}
      />

      {/* Featured Properties Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Featured Properties
              </h2>
              <p className="text-gray-600 text-lg">
                Handpicked luxury properties for discerning buyers
              </p>
            </div>
            <Link
              href="/properties"
              className="hidden md:inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
            >
              View All
              <svg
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>

          {featuredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProperties.map((property) => (
                <Link
                  key={property.id}
                  href={`/properties/${property.slug}`}
                  className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={property.images?.[0] || "/placeholder.jpg"}
                      alt={property.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {property.featured && (
                      <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Featured
                      </div>
                    )}
                    <div className="absolute top-4 right-4 bg-white text-gray-800 px-3 py-1 rounded-full text-sm font-semibold capitalize">
                      For {property.status}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {property.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {property.description}
                    </p>

                    <p className="text-2xl font-bold text-blue-600 mb-4">
                      {formatPrice(property.price)}
                    </p>

                    <div className="flex items-center gap-4 text-gray-600 text-sm">
                      <div className="flex items-center gap-1">
                        <Bed size={18} />
                        <span>{property.bedrooms}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Bath size={18} />
                        <span>{property.bathrooms}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Maximize size={18} />
                        <span>{property.area.toLocaleString()} sqft</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                Loading featured properties...
              </p>
            </div>
          )}

          <div className="mt-12 text-center md:hidden">
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-semibold"
            >
              View All Properties
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Find Your Perfect Property?
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Our expert agents are here to help you every step of the way
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/properties"
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition font-semibold"
            >
              Browse Properties
            </Link>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white hover:text-blue-600 transition font-semibold"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
