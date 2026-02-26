import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CarCard from '../ui/CarCard';

// ✅ Added "dark = false" prop
const CarSlider = ({ title, cars, viewAllLink, dark = false }) => {
  const sliderRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const displayCars = [...cars, ...cars];

  // --- AUTO-SCROLL LOGIC ---
  useEffect(() => {
    let intervalId;

    if (!isHovered && sliderRef.current) {
      intervalId = setInterval(() => {
        const slider = sliderRef.current;
        const cardWidth =
          slider.querySelector('div')?.offsetWidth + 16 || 300;

        if (
          slider.scrollLeft + slider.clientWidth >=
          slider.scrollWidth - 10
        ) {
          slider.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          slider.scrollBy({ left: cardWidth, behavior: 'smooth' });
        }
      }, 3000);
    }

    return () => clearInterval(intervalId);
  }, [isHovered]);

  // --- MANUAL NAVIGATION ---
  const scroll = (direction) => {
    if (sliderRef.current) {
      const cardWidth =
        sliderRef.current.querySelector('div')?.offsetWidth + 16 || 300;

      sliderRef.current.scrollBy({
        left: direction === 'left' ? -cardWidth : cardWidth,
        behavior: 'smooth',
      });
    }
  };

  if (!cars || cars.length === 0) return null;

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header & Navigation Arrows */}
        <div className="flex justify-between items-end mb-8">

          {/* ✅ Dynamic title color */}
          <h2
            className={`text-3xl font-black tracking-tight ${
              dark ? 'text-white' : 'text-slate-900'
            }`}
          >
            {title}
          </h2>

          {/* ✅ Dynamic arrow styling */}
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scroll('left')}
              className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all focus:outline-none ${
                dark
                  ? 'border-gray-600 text-gray-400 hover:border-white hover:text-white'
                  : 'border-gray-200 text-gray-500 hover:border-red-800 hover:text-red-800 hover:bg-red-50'
              }`}
            >
              &larr;
            </button>

            <button
              onClick={() => scroll('right')}
              className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all focus:outline-none ${
                dark
                  ? 'border-gray-600 text-gray-400 hover:border-white hover:text-white'
                  : 'border-gray-200 text-gray-500 hover:border-red-800 hover:text-red-800 hover:bg-red-50'
              }`}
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
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {displayCars.map((car, index) => (
            <div
              key={`${car.id}-${index}`}
              className="snap-start shrink-0 w-[260px] sm:w-[280px]"
            >
              <CarCard car={car} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        {viewAllLink && (
          <div className="mt-4 flex justify-center">
            <Link to={viewAllLink}>
              <button
                className={`px-8 py-3 rounded-2xl font-bold border-2 transition-all duration-300 ${
                  dark
                    ? 'border-white text-white hover:bg-white hover:text-black'
                    : 'border-red-800 text-red-800 hover:bg-red-800 hover:text-white'
                }`}
              >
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