import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCarContext } from '../../context/CarContext';

const Hero = () => {
  const navigate = useNavigate();
  const { brands, getModelsByBrand } = useCarContext();
  
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [price, setPrice] = useState('');

  const availableModels = getModelsByBrand(brand);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({ search, brand, model, price });
    navigate(`/all-cars?${params.toString()}`);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center pt-12 pb-12 overflow-hidden">
      
      {/* Background Image & Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&q=80&w=2000" 
          alt="Premium Sports Car" 
          className="w-full h-full object-cover object-center"
        />
        {/* Sleek radial gradient for maximum readability and mood */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center mt-12 md:mt-0">
        
        {/* Typography Updates */}
        <div className="relative inline-block mb-6">
  <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-r from-g-red via-pink-500 to-g-red animate-gradient-spin blur-sm opacity-70"></div>
  
  <div className="relative inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg">
    <span className="text-g-red font-bold">Gaadiyaan</span>
    <span className="w-1 h-1 bg-white rounded-full"></span>
    <span className="text-white font-medium">Milengi Yahan</span>
  </div>
</div>

        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-6 drop-shadow-2xl leading-tight">
          Find Your <br className="md:hidden" /> Perfect Ride
        </h1>
        <p className="text-lg md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto font-light drop-shadow-lg">
          Search thousands of certified, premium vehicles from trusted local dealers. Your dream car is just a click away.
        </p>

        {/* Premium "Pill" Search Bar */}
        <form 
          onSubmit={handleSearch} 
          className="bg-white p-2 md:p-3 rounded-3xl md:rounded-full shadow-2xl max-w-5xl w-full flex flex-col md:flex-row items-center relative z-20"
        >
          {/* Search Keyword */}
          <div className="w-full md:flex-1 px-4 py-3 md:py-0 text-left">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider pl-1 mb-1">Keyword</label>
            <input 
              type="text" 
              placeholder="Search cars..." 
              className="w-full bg-transparent text-gray-900 font-semibold placeholder-gray-400 focus:outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="hidden md:block w-px h-12 bg-gray-200 mx-2"></div>

          {/* Brand Dropdown */}
          <div className="w-full md:w-48 px-4 py-3 md:py-0 border-t md:border-t-0 border-gray-100 text-left">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider pl-1 mb-1">Make</label>
            <select 
              className="w-full bg-transparent text-gray-900 font-semibold cursor-pointer focus:outline-none appearance-none"
              value={brand}
              onChange={(e) => { setBrand(e.target.value); setModel(''); }}
            >
              <option value="">Any Brand</option>
              {brands.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          <div className="hidden md:block w-px h-12 bg-gray-200 mx-2"></div>

          {/* Model Dropdown */}
          <div className="w-full md:w-48 px-4 py-3 md:py-0 border-t md:border-t-0 border-gray-100 text-left">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider pl-1 mb-1">Model</label>
            <select 
              className="w-full bg-transparent text-gray-900 font-semibold cursor-pointer focus:outline-none appearance-none disabled:opacity-40"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              disabled={!brand}
            >
              <option value="">Any Model</option>
              {availableModels.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>

          <div className="hidden md:block w-px h-12 bg-gray-200 mx-2"></div>

          {/* Price Dropdown */}
          <div className="w-full md:w-48 px-4 py-3 md:py-0 border-t md:border-t-0 border-gray-100 text-left ">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider pl-1 mb-1">Budget</label>
            <select 
              className="w-full bg-transparent text-gray-900 font-semibold cursor-pointer focus:outline-none appearance-none"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            >
              <option value="">No Max Price</option>
              <option value="20000">Under ₹3L</option>
              <option value="40000">Under ₹4L</option>
              <option value="60000">Under ₹6L</option>
              <option value="80000">Under ₹8L</option>
            </select>
          </div>

          {/* Search Button */}
          <button 
            type="submit" 
            className="w-full md:w-auto bg-red-700 hover:bg-red-900 text-white rounded-2xl md:rounded-full px-8 py-4 font-bold transition-all shadow-lg shadow-g-red/30 mt-4 md:mt-0 md:ml-2 flex items-center justify-center gap-2 group"
          >
            <span>Search</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </button>

        </form>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center opacity-70">
        <span className="text-white text-xs font-medium uppercase tracking-widest mb-2">Scroll to Discover</span>
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;