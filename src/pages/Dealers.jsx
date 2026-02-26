import Container from '../components/layout/Container';
import { mockDealers } from '../data/mockDealers';
import { Link } from 'react-router-dom';

const Dealers = () => {
  return (
    <Container className="py-8 pt-30">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Our Partner Dealers</h1>
        <p className="mt-2 text-gray-600">Connect with highly-rated local dealerships.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockDealers.map((dealer) => (
          <div key={dealer.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
            <img 
              src={dealer.imageUrl} 
              alt={dealer.name} 
              className="w-full h-48 object-cover"
            />
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gray-900">{dealer.name}</h3>
                <span className="flex items-center text-yellow-500 text-sm font-bold bg-yellow-50 px-2 py-1 rounded">
                  ★ {dealer.rating}
                </span>
              </div>
              <p className="text-gray-500 mb-4">{dealer.location}</p>
              
              <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">
                  {dealer.inventoryCount} Vehicles Available
                </span>
                <Link to="/inventory" className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                  View Stock &rarr;
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default Dealers;