import { useState } from 'react';
import Container from '../components/layout/Container';
import VehicleCard from '../components/inventory/VehicleCard';
import InventorySidebar from '../components/inventory/InventorySidebar';
import { mockVehicles } from '../data/mockVehicles';

const Inventory = () => {
  // State to track active filters
  const [filters, setFilters] = useState({
    make: '',
    maxPrice: '',
    maxMileage: ''
  });

  // Filter the mock data based on the current state
  const filteredVehicles = mockVehicles.filter(vehicle => {
    let matchesMake = true;
    let matchesPrice = true;
    let matchesMileage = true;

    if (filters.make) {
      matchesMake = vehicle.make === filters.make;
    }
    
    if (filters.maxPrice) {
      matchesPrice = vehicle.price <= parseInt(filters.maxPrice);
    }
    
    if (filters.maxMileage) {
      matchesMileage = vehicle.mileage <= parseInt(filters.maxMileage);
    }

    return matchesMake && matchesPrice && matchesMileage;
  });

  return (
    <Container className="py-8 mt-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Vehicle Inventory</h1>
        <p className="mt-2 text-gray-600">Showing {filteredVehicles.length} vehicles matching your criteria.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Column */}
        <div className="w-full lg:w-1/4">
          <div className="sticky top-24">
            <InventorySidebar filters={filters} setFilters={setFilters} />
          </div>
        </div>

        {/* Vehicle Grid Column */}
        <div className="w-full lg:w-3/4">
          {filteredVehicles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 text-center rounded-lg border border-gray-200">
              <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900">No vehicles found</h3>
              <p className="mt-1 text-gray-500">Try adjusting your filters to see more results.</p>
              <button 
                onClick={() => setFilters({ make: '', maxPrice: '', maxMileage: '' })}
                className="mt-4 text-blue-600 font-medium hover:text-blue-800"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
};

export default Inventory;