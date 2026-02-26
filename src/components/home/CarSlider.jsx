import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CarCard from '../ui/CarCard';
import Button from '../ui/Button';

const CarSlider = ({ title, cars, viewAllLink }) => {
  const sliderRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Duplicate the array to create the infinite scroll illusion
  const infiniteCars = [...cars, ...cars];

  // Auto-scroll logic
  useEffect(() => {
    if (isHovered || !sliderRef.current) return;
    
    const interval = setInterval(() => {
      if (sliderRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
        
        // If we've scrolled past the first set of duplicated cars, snap back to start instantly
        if (scrollLeft >= scrollWidth / 2) {
          sliderRef.current.style.scrollBehavior = 'auto'; // Turn off smooth scroll temporarily
          sliderRef.current.scrollLeft = 0; // Snap back
          
          // Re-enable smooth scroll and move forward immediately
          setTimeout(() => {
            if (sliderRef.current) {
              sliderRef.current.style.scrollBehavior = 'smooth';
              sliderRef.current.scrollBy({ left: 350, behavior: 'smooth' });
            }
          }, 50);
        } else {
          sliderRef.current.scrollBy({ left: 350, behavior: 'smooth' });
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isHovered]);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
          <div className="flex gap-2">
            <button onClick={() => scroll('left')} className="p-3 rounded-full bg-white border border-gray-200 hover:bg-gray-100 shadow-sm transition">
               &larr;
            </button>
            <button onClick={() => scroll('right')} className="p-3 rounded-full bg-white border border-gray-200 hover:bg-gray-100 shadow-sm transition">
               &rarr;
            </button>
          </div>
        </div>

        {/* Scroll Container */}
        {/* Scroll Container */}
        <div 
          ref={sliderRef}
          // I reduced the gap here from gap-6 to gap-4 to keep them closer together
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', scrollBehavior: 'smooth' }}
        >
          {infiniteCars.map((car, index) => (
            // CHANGED: Added w-[260px] sm:w-[280px] to make the cards visibly smaller/narrower
            <div key={`${car.id}-${index}`} className="snap-start shrink-0 w-[260px] sm:w-[280px]">
              <CarCard car={car} />
            </div>
          ))}
        </div>

        {/* View All Button */}
       {viewAllLink && (
          <div className="mt-8 flex justify-center">
            <Link to={viewAllLink}>
              {/* CHANGED: Added border-red-800, text-red-800, and hover states */}
              <button className="px-8 py-3 rounded-2xl font-semibold border-2 border-red-800 text-red-800 hover:bg-red-800 hover:text-white transition-all duration-300">
                View All {title}
              </button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default CarSlider;