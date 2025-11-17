import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Mock images - replace with your actual imports
import apartment from '../../../img/apartment.png';

import villa from '../../../img/villa.png';

import house from '../../../img/house.png';

import building1 from '../../../img/building1.png';

import garage from '../../../img/garage.png';

import office from '../../../img/office.png';

import sho4 from '../../../img/sho4.png';

type PropertyType = {
  id: number;
  name: string;
  icon: string;
  path: string;
};

const propertyTypes: PropertyType[] = [
  {
    id: 1,
    name: "Appartement",
    icon: apartment,
    path: "/property/real-estate/type/Apartment",
  },
  {
    id: 2,
    name: "Villa",
    icon: villa,
    path: "/property/real-estate/type/Villa",
  },
  {
    id: 3,
    name: "Maison",
    icon: house,
    path: "/property/real-estate/type/House",
  },
  {
    id: 4,
    name: "Bureau",
    icon: office,
    path: "/property/real-estate/type/Office",
  },
  {
    id: 5,
    name: "Terrain",
    icon: building1,
    path: "/property/real-estate/type/Building",
  },
  {
    id: 6,
    name: "Local Commercial",
    icon: sho4,
    path: "/property/real-estate/type/Shop",
  },
  {
    id: 7,
    name: "Garage",
    icon: sho4,
    path: "/property/real-estate/type/Shop",
  }
];

const RealEstateTypes: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [slidesPerView, setSlidesPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      const totalItems = propertyTypes.length;
      let newSlidesPerView;
      
      if (window.innerWidth < 640) {
        newSlidesPerView = 1;
      } else if (window.innerWidth < 1024) {
        newSlidesPerView = 2;
      } else {
        newSlidesPerView = 3;
      }
      
      // Ensure we don't show more slides than available items
      newSlidesPerView = Math.min(newSlidesPerView, totalItems);
      
      setSlidesPerView(newSlidesPerView);
      
      // Reset current index if it's out of bounds for new slides per view
      const newMaxIndex = Math.max(0, totalItems - newSlidesPerView);
      setCurrentIndex(prev => Math.min(prev, newMaxIndex));
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, propertyTypes.length - slidesPerView);
  const canNavigate = maxIndex > 0;

  // Auto-play functionality - only if there are slides to navigate
  useEffect(() => {
    if (!isAutoPlaying || !canNavigate) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 2000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, maxIndex, canNavigate]);

  const nextSlide = () => {
    if (!canNavigate) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    if (!canNavigate) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const goToSlide = (index: number) => {
    if (!canNavigate) return;
    setCurrentIndex(Math.min(index, maxIndex));
  };

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  return (
    <div className="py-8 sm:py-12 lg:py-16">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Explorez Nos Catégories
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Découvrez une gamme variée de propriétés adaptées à vos besoins.
          </p>
        </div>

        {/* Slider Container */}
        <div 
          className="relative"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Navigation Buttons - Only show if there are slides to navigate */}
          {canNavigate && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-2 sm:left-0 top-1/2 -translate-y-1/2 sm:-translate-x-4 z-10 bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg rounded-full p-2 sm:p-3 transition-all duration-300 hover:scale-110 group"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6 text-gray-700 group-hover:text-[#219EBC]" />
              </button>

              <button
                onClick={nextSlide}
                className="absolute right-2 sm:right-0 top-1/2 -translate-y-1/2 sm:translate-x-4 z-10 bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg rounded-full p-2 sm:p-3 transition-all duration-300 hover:scale-110 group"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6 text-gray-700 group-hover:text-[#219EBC]" />
              </button>
            </>
          )}

          {/* Slider Content */}
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${(currentIndex * 100) / slidesPerView}%)`,
              }}
            >
              {propertyTypes.map(({ id, name, icon, path }) => (
                <div
                  key={id}
                  className="flex-shrink-0 px-2 sm:px-3"
                  style={{ width: `${100 / slidesPerView}%` }}
                >
                  <a
                    href={path}
                    className="group relative block overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border border-gray-100"
                  >
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-[#219EBC]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <div className="relative p-4 sm:p-6 lg:p-8">
                      <div className="flex justify-center mb-4 sm:mb-6">
                        <div className="relative">
                          <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full bg-gradient-to-br from-[#219EBC]/10 to-[#219EBC]/20 group-hover:from-[#219EBC]/20 group-hover:to-[#219EBC]/30 transition-all duration-300 shadow-inner">
                            <img
                              src={icon}
                              alt={name}
                              className="w-8 h-8 sm:w-10 sm:h-10 lg:w-14 lg:h-14 object-contain transition-transform duration-300 group-hover:scale-110"
                            />
                          </div>
                          {/* Floating ring effect */}
                          <div className="absolute inset-0 rounded-full border-2 border-[#219EBC]/30 scale-110 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300"></div>
                        </div>
                      </div>
                      
                      <h3 className="text-center text-sm sm:text-lg lg:text-xl font-semibold text-gray-800 group-hover:text-[#219EBC] transition-colors duration-300 mb-2">
                        {name}
                      </h3>
                      
                      {/* Animated underline */}
                      <div className="h-0.5 sm:h-1 bg-[#219EBC] mx-auto transition-all duration-300 w-0 group-hover:w-8 sm:group-hover:w-12 rounded-full"></div>
                    </div>

                    {/* Bottom accent line */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#219EBC] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          {canNavigate && (
            <div className="flex justify-center mt-6 sm:mt-8 space-x-1.5 sm:space-x-2">
              {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-[#219EBC] scale-125' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}

          {/* Progress Bar */}
          {canNavigate && (
            <div className="mt-3 sm:mt-4 mx-auto w-48 sm:w-64 h-0.5 sm:h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#219EBC] transition-all duration-300 rounded-full"
                style={{ 
                  width: `${((currentIndex + 1) / (maxIndex + 1)) * 100}%` 
                }}
              ></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RealEstateTypes;