"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Award, Tag } from "lucide-react";
import { HeroCarouselProps, HeroSlide } from "models/types";

const HeroCarousel = ({
  onSearch,
  searchQuery,
  areaQuery,
  areas,
  slides: propSlides,
}: HeroCarouselProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery || "");
  const [localAreaQuery, setLocalAreaQuery] = useState(areaQuery || "");

  const defaultSlides: HeroSlide[] = [
    // {
    //   type: "search",
    //   title: "Find Your Dream Home",
    //   subtitle:
    //     "Discover premium properties in Dubai's most sought-after locations",
    //   image:
    //     "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1950&q=80",
    //   showSearch: true,
    // },
    // {
    //   type: "promo",
    //   title: "Limited Time Offer",
    //   subtitle: "Get 5% off on selected luxury villas this month",
    //   badge: "Special Promo",
    //   image:
    //     "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1950&q=80",
    //   cta: { text: "View Offers", link: "/properties?promo=true" },
    //   icon: <Tag className="w-6 h-6" />,
    // },
    // {
    //   type: "agent",
    //   title: "Meet Our Top Agent",
    //   subtitle: "Sarah Johnson - 15 years experience, 500+ successful deals",
    //   badge: "Featured Agent",
    //   image:
    //     "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1950&q=80",
    //   cta: { text: "Contact Agent", link: "/contact" },
    //   icon: <Award className="w-6 h-6" />,
    // },
    // {
    //   type: "news",
    //   title: "Dubai Property Market Insights",
    //   subtitle:
    //     "Real estate prices surge 12% in Q4 2024 - Read our latest market report",
    //   badge: "Market News",
    //   image:
    //     "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1950&q=80",
    //   cta: { text: "Read More", link: "/news" },
    //   icon: <Star className="w-6 h-6" />,
    // },
  ];
  const slides =
    propSlides && propSlides.length > 0 ? propSlides : defaultSlides;
  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isAutoPlaying, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
  };

  const handleSearch = () => {
    onSearch({ text: localSearchQuery, area: localAreaQuery });
  };

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
          <div className="absolute inset-0 bg-black bg-opacity-50" />

          {/* Content */}
          <div className="relative z-10 h-full flex items-center justify-center px-6">
            <div className="text-center text-white max-w-4xl">
              {/* Badge */}
              {slide.badge && (
                <div className="inline-flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-full mb-6">
                  {slide.icon}
                  <span className="font-semibold">{slide.badge}</span>
                </div>
              )}

              {/* Title */}
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                {slide.title}
              </h1>

              {/* Subtitle */}
              <p className="text-xl md:text-2xl text-gray-200 mb-12">
                {slide.subtitle}
              </p>

              {/* Search Bar (only for search slide) */}
              {slide.showSearch && (
                <div className="bg-white rounded-lg shadow-2xl p-6 max-w-3xl mx-auto">
                  <div className="flex flex-col md:flex-row gap-4">
                    <input
                      type="text"
                      placeholder="Search properties..."
                      value={localSearchQuery}
                      onChange={(e) => setLocalSearchQuery(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-800"
                    />
                    <select
                      value={localAreaQuery}
                      onChange={(e) => setLocalAreaQuery(e.target.value)}
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-800"
                    >
                      <option value="">All Areas</option>
                      {areas.map((area: any) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={handleSearch}
                      className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold whitespace-nowrap"
                    >
                      Search
                    </button>
                  </div>
                </div>
              )}

              {/* CTA Button (for other slide types) */}
              {slide.cta && (
                <a
                  href={slide.cta.link}
                  className="inline-block px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold text-lg"
                >
                  {slide.cta.text}
                </a>
              )}
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full transition backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full transition backdrop-blur-sm"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide
                ? "bg-white w-8"
                : "bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
