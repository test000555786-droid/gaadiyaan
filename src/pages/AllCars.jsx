import { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/layout/Container';
import CarCard from '../components/ui/CarCard';
import { useCarContext } from '../context/CarContext';
import Button from '../components/ui/Button';

const AllCars = () => {
  const { cars, brands } = useCarContext();

  // State for Filters
  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');

  // Filter and Sort Logic
  const filteredAndSortedCars = cars
    .filter(car => {
      const matchesSearch = `${car.make} ${car.model} ${car.year}`.toLowerCase().includes(search.toLowerCase());
      const matchesBrand = brandFilter === '' || car.make === brandFilter;
      return matchesSearch && matchesBrand;
    })
    .sort((a, b) => {
      if (sortOrder === 'price-low') return a.price - b.price;
      if (sortOrder === 'price-high') return b.price - a.price;
      return b.year - a.year; // newest default
    });

  const inputStyle = "bg-white border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none text-gray-700 font-medium w-full shadow-sm";

  return (
    <div className="bg-gray-50 min-h-screen pb-20 pt-10">
      
      {/* Sleek Dark Header */}
      <div className="bg-slate-900 pt-16 pb-24 border-b border-slate-800 relative overflow-hidden">
        {/* Abstract Background shapes */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600 opacity-20 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        
        <Container className="relative z-10">
          <div className="flex items-center text-slate-400 text-sm font-medium mb-4">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">All Vehicles</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Complete Inventory
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl">
            Browse our entire collection of verified, high-quality vehicles. Use the filters below to find exactly what you're looking for.
          </p>
        </Container>
      </div>

      <Container className="relative z-20 -mt-12">
        {/* Floating Filter Bar */}
        <div className="bg-white/80 backdrop-blur-xl p-4 md:p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col md:flex-row gap-4 mb-10 sticky top-24 z-30">
          
          <div className="flex-grow">
            <input 
              type="text" 
              placeholder="Search make, model, or year..." 
              className={inputStyle}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="md:w-48 shrink-0">
            <select 
              className={inputStyle}
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
            >
              <option value="">All Brands</option>
              {brands.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>

          <div className="md:w-48 shrink-0">
            <select 
              className={inputStyle}
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-8 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">
            {filteredAndSortedCars.length} {filteredAndSortedCars.length === 1 ? 'Vehicle' : 'Vehicles'} Found
          </h2>
          {(search || brandFilter) && (
            <button 
              onClick={() => { setSearch(''); setBrandFilter(''); }}
              className="text-sm font-bold text-blue-600 hover:text-blue-800 transition"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Grid Layout */}
        {filteredAndSortedCars.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {filteredAndSortedCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div className="bg-white p-16 rounded-3xl shadow-sm border border-gray-100 text-center">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No cars found</h3>
            <p className="text-gray-500 mb-6">We couldn't find any vehicles matching your current filters.</p>
            <Button variant="outline" onClick={() => { setSearch(''); setBrandFilter(''); }}>
              View All Cars
            </Button>
          </div>
        )}
      </Container>
    </div>
  );
};

export default AllCars;