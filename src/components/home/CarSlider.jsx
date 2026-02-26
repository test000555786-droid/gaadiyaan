import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CarCard from '../ui/CarCard';

const CarSlider = ({ title, cars, viewAllLink }) => {
  const sliderRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // We duplicate the cars array to make the slider look longer and fuller
  const displayCars = [...cars, ...cars]; 

  // --- AUTO-SCROLL LOGIC ---
  useEffect(() => {
    let intervalId;

    // Only auto-scroll if the mouse is NOT hovering over the slider
    if (!isHovered && sliderRef.current) {
      intervalId = setInterval(() => {
        const slider = sliderRef.current;
        
        // Calculate the width of one card + the gap (approx 280px + 16px)
        const cardWidth = slider.querySelector('div')?.offsetWidth + 16 || 300;
        
        // Check if we have reached the end of the scrollable area
        // (slider.scrollWidth is total width, slider.clientWidth is visible width)
        if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10) {
          // If at the end, smoothly rewind to the beginning
          slider.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // Otherwise, scroll right by exactly one card width
          slider.scrollBy({ left: cardWidth, behavior: 'smooth' });
        }
      }, 3000); // 3000ms = 3 seconds per slide
    }

    // Cleanup the interval when the component unmounts or hover state changes
    return () => clearInterval(intervalId);
  }, [isHovered]);

  // --- MANUAL NAVIGATION BUTTONS ---
  const scroll = (direction) => {
    if (sliderRef.current) {
      const cardWidth = sliderRef.current.querySelector('div')?.offsetWidth + 16 || 300;
      sliderRef.current.scrollBy({ 
        left: direction === 'left' ? -cardWidth : cardWidth, 
        behavior: 'smooth' 
      });
    }
  };

  if (!cars || cars.length === 0) return null;

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Navigation Arrows */}
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">{title}</h2>
          
          {/* Custom Navigation Arrows */}
          <div className="hidden md:flex gap-2">
            <button 
              onClick={() => scroll('left')} 
              className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-red-800 hover:text-red-800 hover:bg-red-50 transition-all focus:outline-none"
            >
              &larr;
            </button>
            <button 
              onClick={() => scroll('right')} 
              className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-red-800 hover:text-red-800 hover:bg-red-50 transition-all focus:outline-none"
            >
              &rarr;
            </button>
          </div>
        </div>

        {/* Scroll Container */}
        <div 
          ref={sliderRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-8 pt-4 -mt-4 px-2 -mx-2"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          // Hides the default scrollbar for a cleaner look
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} 
        >
          {displayCars.map((car, index) => (
            // Cards are restricted to 260px (mobile) and 280px (desktop)
            <div key={`${car.id}-${index}`} className="snap-start shrink-0 w-[260px] sm:w-[280px]">
              <CarCard car={car} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        {viewAllLink && (
          <div className="mt-4 flex justify-center">
            <Link to={viewAllLink}>
              <button className="px-8 py-3 rounded-2xl font-bold border-2 border-red-800 text-red-800 hover:bg-red-800 hover:text-white transition-all duration-300">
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