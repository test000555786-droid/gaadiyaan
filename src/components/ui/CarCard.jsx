import { Link } from 'react-router-dom';

const CarCard = ({ car }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group h-full w-full">
      
      <div className="relative h-48 overflow-hidden bg-gray-200">
        <img 
          src={car.imageUrl} 
          alt={`${car.make} ${car.model}`} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-slate-900 mb-1 line-clamp-1">
          {car.year} {car.make} {car.model}
        </h3>
        <p className="text-xs text-gray-500 mb-3">{car.dealer}</p>
        
        <p className="text-xl font-black text-red-800 mb-4">
          ₹{car.price?.toLocaleString('en-IN')}
        </p>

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
            {/* FIXED: Swapped to a native button to stop hover conflict. 
                Added hover:!bg-red-900 so it gets slightly darker when hovered directly! */}
            <button className="w-full py-2.5 text-sm font-bold border-2 border-red-800 rounded-2xl text-red-800 group-hover:bg-red-800 group-hover:text-white hover:!bg-red-900 hover:!border-red-900 transition-all duration-300">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarCard;