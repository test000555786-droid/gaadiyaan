const InventorySidebar = ({ filters, setFilters }) => {
  // Extract unique makes from our mock data (or hardcode them for now)
  const makes = ['All', 'Toyota', 'Ford', 'Honda', 'BMW', 'Chevrolet', 'Tesla'];

  const handleMakeChange = (e) => {
    const value = e.target.value === 'All' ? '' : e.target.value;
    setFilters({ ...filters, make: value });
  };

  const handlePriceChange = (e) => {
    setFilters({ ...filters, maxPrice: e.target.value });
  };

  const handleMileageChange = (e) => {
    setFilters({ ...filters, maxMileage: e.target.value });
  };

  const clearFilters = () => {
    setFilters({ make: '', maxPrice: '', maxMileage: '' });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Filters</h2>
        <button 
          onClick={clearFilters}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          Clear All
        </button>
      </div>

      {/* Make Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Make</label>
        <select 
          value={filters.make || 'All'}
          onChange={handleMakeChange}
          className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
        >
          {makes.map(make => (
            <option key={make} value={make}>{make}</option>
          ))}
        </select>
      </div>

      {/* Maximum Price Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Max Price</label>
        <select 
          value={filters.maxPrice}
          onChange={handlePriceChange}
          className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
        >
          <option value="">Any Price</option>
          <option value="25000">Under $25,000</option>
          <option value="35000">Under $35,000</option>
          <option value="45000">Under $45,000</option>
          <option value="60000">Under $60,000</option>
        </select>
      </div>

      {/* Maximum Mileage Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Max Mileage</label>
        <select 
          value={filters.maxMileage}
          onChange={handleMileageChange}
          className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
        >
          <option value="">Any Mileage</option>
          <option value="20000">Under 20,000 mi</option>
          <option value="40000">Under 40,000 mi</option>
          <option value="60000">Under 60,000 mi</option>
          <option value="100000">Under 100,000 mi</option>
        </select>
      </div>
    </div>
  );
};

export default InventorySidebar;