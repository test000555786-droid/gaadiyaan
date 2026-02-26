import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Inventory from '../pages/Inventory';
import VehicleDetails from '../pages/VehicleDetails';
import Dealers from '../pages/Dealers';
import DealerAuth from '../pages/DealerAuth';
import DealerDashboard from '../pages/DealerDashboard';
import NotFound from '../pages/NotFound';
import About from '../pages/About';     
import Contact from '../pages/Contact'; 
// Import the new pages:
import FeaturedCars from '../pages/FeaturedCars';
import MostSearchedCars from '../pages/MostSearchedCars';
import AllCars from '../pages/AllCars'; // 1. Import the new page
import LuxuryCars from '../pages/LuxuryCars';
import AdminDashboard from '../pages/AdminDashboard';


const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/inventory" element={<Inventory />} />
      <Route path="/inventory/:id" element={<VehicleDetails />} />
      <Route path="/all-cars" element={<AllCars />} />
      <Route path="/dealers" element={<Dealers />} />
      <Route path="/about" element={<About />} />       
      <Route path="/contact" element={<Contact />} />   
      <Route path="/login" element={<DealerAuth />} />
      <Route path="/dashboard" element={<DealerDashboard />} />
      
      {/* Add the two new routes below: */}
      <Route path="/featured" element={<FeaturedCars />} />
      <Route path="/most-searched" element={<MostSearchedCars />} />
      
      <Route path="/luxury" element={<LuxuryCars />} />
      
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;