import { createContext, useContext, useState, useEffect } from 'react';
import { mockVehicles } from '../data/mockVehicles';

const CarContext = createContext();

export const useCarContext = () => useContext(CarContext);

// Initial Mock Dealers
const initialDealers = [
  { id: 'd1', name: 'City Auto Sales', email: 'admin@cityauto.com', phone: '(555) 123-4567', status: 'active', listings: 4 },
  { id: 'd2', name: 'Metro Ford', email: 'sales@metroford.com', phone: '(555) 987-6543', status: 'active', listings: 3 },
  { id: 'd3', name: 'Luxury Imports', email: 'contact@luxury.com', phone: '(555) 555-5555', status: 'paused', listings: 5 },
];

export const CarProvider = ({ children }) => {
  // Initialize inventory with featured/searched flags for the first few cars
  const [inventory, setInventory] = useState(
    mockVehicles.map((car, index) => ({
      ...car,
      isFeatured: index < 8,
      isMostSearched: index > 5 && index < 14,
    }))
  );

  const [dealers, setDealers] = useState(initialDealers);

  // Derived state for the frontend
  const featuredCars = inventory.filter(car => car.isFeatured);
  const mostSearchedCars = inventory.filter(car => car.isMostSearched);
  const premiumBrands = ['BMW', 'Mercedes-Benz', 'Audi', 'Porsche', 'Lexus', 'Land Rover', 'Jaguar', 'Tesla'];
  const luxuryCars = inventory.filter(car => 
    premiumBrands.includes(car.make) || car.price >= 2000000 // Assumes 20 Lakhs+ is luxury
  );
  const brands = [...new Set(inventory.map(car => car.make))].sort();

  const getModelsByBrand = (brand) => {
    if (!brand) return [];
    return [...new Set(inventory.filter(car => car.make === brand).map(car => car.model))].sort();
  };

  // --- ADMIN ACTIONS: INVENTORY ---
  const toggleFeatured = (id) => {
    setInventory(inventory.map(car => car.id === id ? { ...car, isFeatured: !car.isFeatured } : car));
  };

  const toggleMostSearched = (id) => {
    setInventory(inventory.map(car => car.id === id ? { ...car, isMostSearched: !car.isMostSearched } : car));
  };
  

  const deleteVehicle = (id) => {
    setInventory(inventory.filter(car => car.id !== id));
  };

  const updateVehicle = (id, updatedData) => {
    setInventory(inventory.map(car => car.id === id ? { ...car, ...updatedData } : car));
  };

  // --- ADMIN ACTIONS: DEALERS ---
  const toggleDealerStatus = (id) => {
    setDealers(dealers.map(dealer => 
      dealer.id === id ? { ...dealer, status: dealer.status === 'active' ? 'paused' : 'active' } : dealer
    ));
  };

  const deleteDealer = (id) => {
    // Also delete all their cars when a dealer is deleted!
    const dealerToDelete = dealers.find(d => d.id === id);
    if (dealerToDelete) {
      setInventory(inventory.filter(car => car.dealer !== dealerToDelete.name));
    }
    setDealers(dealers.filter(dealer => dealer.id !== id));
  };

  return (
    <CarContext.Provider value={{
      cars: inventory,
      featuredCars,
      mostSearchedCars,
      luxuryCars,
      brands,
      dealers,
      getModelsByBrand,
      toggleFeatured,
      toggleMostSearched,
      deleteVehicle,
      updateVehicle,
      toggleDealerStatus,
      deleteDealer
    }}>
      {children}
    </CarContext.Provider>
  );
};