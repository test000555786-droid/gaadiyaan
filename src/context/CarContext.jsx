import { createContext, useContext, useState } from 'react';
import { mockVehicles } from '../data/mockVehicles';

const CarContext = createContext();

export const useCarContext = () => useContext(CarContext);

// ✅ UPDATED Initial Mock Dealers
const initialDealers = [
  {
    id: 'd1',
    name: 'City Auto Sales',
    location: 'Dwarka, New Delhi',
    logo: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=200',
    email: 'admin@cityauto.com',
    phone: '(555) 123-4567',
    status: 'active',
    listings: 4
  },
  {
    id: 'd2',
    name: 'Metro Ford',
    location: 'Noida, UP',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=200',
    email: 'sales@metroford.com',
    phone: '(555) 987-6543',
    status: 'active',
    listings: 3
  },
  {
    id: 'd3',
    name: 'Luxury Imports',
    location: 'Gurgaon, Haryana',
    logo: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=200',
    email: 'contact@luxury.com',
    phone: '(555) 555-5555',
    status: 'paused',
    listings: 5
  }
];

export const CarProvider = ({ children }) => {
  const [inventory, setInventory] = useState(
    mockVehicles.map((car, index) => ({
      ...car,
      isFeatured: index < 8,
      isMostSearched: index > 5 && index < 14,
    }))
  );

  const [dealers, setDealers] = useState(initialDealers);

  const featuredCars = inventory.filter(car => car.isFeatured);
  const mostSearchedCars = inventory.filter(car => car.isMostSearched);

  const premiumBrands = ['BMW', 'Mercedes-Benz', 'Audi', 'Porsche', 'Lexus', 'Land Rover', 'Jaguar', 'Tesla'];

  const luxuryCars = inventory.filter(car =>
    premiumBrands.includes(car.make) || car.price >= 2000000
  );

  const brands = [...new Set(inventory.map(car => car.make))].sort();

  const getModelsByBrand = (brand) => {
    if (!brand) return [];
    return [...new Set(inventory.filter(car => car.make === brand).map(car => car.model))].sort();
  };

  // --- ADMIN ACTIONS: INVENTORY ---

  const toggleFeatured = (id) => {
    setInventory(inventory.map(car =>
      car.id === id ? { ...car, isFeatured: !car.isFeatured } : car
    ));
  };

  const toggleMostSearched = (id) => {
    setInventory(inventory.map(car =>
      car.id === id ? { ...car, isMostSearched: !car.isMostSearched } : car
    ));
  };

  const deleteVehicle = (id) => {
    setInventory(inventory.filter(car => car.id !== id));
  };

  const updateVehicle = (id, updatedData) => {
    setInventory(inventory.map(car =>
      car.id === id ? { ...car, ...updatedData } : car
    ));
  };

  // --- ADMIN ACTIONS: DEALERS ---

  const toggleDealerStatus = (id) => {
    setDealers(dealers.map(dealer =>
      dealer.id === id
        ? { ...dealer, status: dealer.status === 'active' ? 'paused' : 'active' }
        : dealer
    ));
  };

  const deleteDealer = (id) => {
    const dealerToDelete = dealers.find(d => d.id === id);
    if (dealerToDelete) {
      setInventory(inventory.filter(car => car.dealer !== dealerToDelete.name));
    }
    setDealers(dealers.filter(dealer => dealer.id !== id));
  };

  // --- DEALER ACTIONS ---

  // ✅ UPDATED addDealer (with default location + logo)
  const addDealer = (dealerData) => {
    const newDealer = {
      id: `d-${Date.now()}`,
      name: dealerData.name,
      location: dealerData.location || 'Location Pending',
      logo: 'https://via.placeholder.com/150/EEEEEE/991B1B?text=Gaadiyaan+Dealer',
      email: dealerData.email,
      phone: dealerData.phone,
      status: 'active',
      listings: 0
    };

    setDealers([...dealers, newDealer]);
  };

  // ✅ NEW: Update Dealer Profile
  const updateDealerProfile = (dealerId, updatedData) => {
    setDealers(dealers.map(d =>
      d.id === dealerId ? { ...d, ...updatedData } : d
    ));
  };

  // --- ADD VEHICLE ---

  const addVehicle = (carData) => {
    const newCar = {
      ...carData,
      id: `c-${Date.now()}`,
      isFeatured: false,
      isMostSearched: false,
      isPremium:
        premiumBrands.includes(carData.make) ||
        Number(carData.price) >= 3000000,
      imageUrl:
        carData.imageUrl ||
        'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800'
    };

    setInventory([newCar, ...inventory]);

    setDealers(dealers.map(d =>
      d.name === carData.dealer
        ? { ...d, listings: d.listings + 1 }
        : d
    ));
  };

  return (
    <CarContext.Provider
      value={{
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
        deleteDealer,
        addDealer,
        updateDealerProfile,
        addVehicle
      }}
    >
      {children}
    </CarContext.Provider>
  );
};