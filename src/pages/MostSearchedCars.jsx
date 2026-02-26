import { Link } from 'react-router-dom';
import Container from '../components/layout/Container';
import CarCard from '../components/ui/CarCard';
import { useCarContext } from '../context/CarContext';

const MostSearchedCars = () => {
  const { mostSearchedCars } = useCarContext();

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      
      {/* Modern Indigo Hero Section */}
      <div className="relative bg-gradient-to-tr from-gray-900 via-indigo-900 to-indigo-800 py-20 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500 opacity-10 rounded-full blur-[100px]"></div>
        </div>

        <Container className="relative z-10">
          {/* Breadcrumbs */}
          <div className="flex items-center text-indigo-200 text-sm font-medium mb-6">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Trending</span>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight drop-shadow-md flex items-center gap-4">
              Trending Now <span className="text-4xl">🔥</span>
            </h1>
            <p className="text-lg md:text-xl text-indigo-100 font-light leading-relaxed">
              Discover the vehicles everyone is talking about. These are the most viewed, most inquired, and most desired cars on CarMarket today.
            </p>
          </div>
        </Container>
      </div>
      
      {/* Grid Section */}
      <Container className="relative z-20 -mt-10">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-10">
          <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-6">
            <h2 className="text-2xl font-bold text-gray-900">Showing {mostSearchedCars.length} Vehicles</h2>
            <span className="text-sm text-gray-500 bg-gray-100 px-4 py-2 rounded-lg font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Live Data
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {mostSearchedCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default MostSearchedCars;