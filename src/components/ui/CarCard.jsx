import { Link } from 'react-router-dom';
import Button from './Button';

const CarCard = ({ car }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group h-full w-full">
      
      {/* 1. Reduced image height from h-56 to h-48 */}
      <div className="relative h-48 overflow-hidden bg-gray-200">
        <img 
          src={car.imageUrl} 
          alt={`${car.make} ${car.model}`} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* 2. Tightened internal padding from p-6 to p-4 */}
      <div className="p-4 flex flex-col flex-grow">
        
        {/* 3. Slightly smaller text sizes */}
        <h3 className="text-lg font-bold text-slate-900 mb-1 line-clamp-1">
          {car.year} {car.make} {car.model}
        </h3>
        <p className="text-xs text-gray-500 mb-3">{car.dealer}</p>
        
        {/* Updated to Rupee symbol (₹) and slightly smaller text */}
        <p className="text-xl font-black text-red-800 mb-4">
          ₹{car.price?.toLocaleString('en-IN')}
        </p>

        {/* 4. More compact Specs Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-4 bg-gray-50 p-3 rounded-xl border border-gray-100">
          <div className="flex items-center gap-1">
             <span className="font-bold text-slate-900">{car.mileage?.toLocaleString('en-IN') || '0'} km</span>
          </div>
          <div className="flex items-center gap-1">
             <span className="font-bold text-slate-900">{car.fuelType || 'Petrol'}</span>
          </div>
          <div className="flex items-center gap-1 col-span-2">
             <span className="font-bold text-slate-900">{car.transmission || 'Automatic'}</span>
          </div>
        </div>

        <div className="mt-auto pt-2">
          <Link to={`/inventory/${car.id}`} className="w-full block">
            {/* 5. Made the button slightly thinner by overriding the global padding with py-2.5 */}
            <Button variant="outline" className="w-full py-2.5 text-sm border-red-800 text-red-800 group-hover:bg-red-800 group-hover:text-white transition-colors duration-300">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarCard;