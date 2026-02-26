import { Link } from 'react-router-dom';

const VehicleCard = ({ vehicle }) => {
  // Utility to format numbers as currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Utility to format mileage with commas
  const formatMileage = (miles) => {
    return new Intl.NumberFormat('en-US').format(miles) + ' mi';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-300">
      {/* Image Container */}
      <div className="aspect-w-16 aspect-h-10 bg-gray-200 relative overflow-hidden">
        <img 
          src={vehicle.imageUrl} 
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`} 
          className="w-full h-48 object-cover"
        />
      </div>

      {/* Content Container */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-1">
            {vehicle.year} {vehicle.make} {vehicle.model}
          </h3>
        </div>
        
        <p className="text-2xl font-extrabold text-blue-600 mb-4">
          {formatCurrency(vehicle.price)}
        </p>

        <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
          <span className="flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
            {formatMileage(vehicle.mileage)}
          </span>
          <span className="flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
            </svg>
            {vehicle.dealer}
          </span>
        </div>

        {/* Push button to bottom if content varies in height */}
        <div className="mt-auto pt-4 border-t border-gray-100">
          <Link 
            to={`/inventory/${vehicle.id}`} 
            className="block w-full text-center bg-gray-50 hover:bg-gray-100 text-gray-900 border border-gray-200 font-medium py-2 px-4 rounded transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;