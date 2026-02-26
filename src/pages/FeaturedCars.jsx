import { Link } from 'react-router-dom';
import Container from '../components/layout/Container';
import CarCard from '../components/ui/CarCard';
import { useCarContext } from '../context/CarContext';

const FeaturedCars = () => {
  const { featuredCars } = useCarContext();

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      
      {/* Modern Gradient Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 py-20 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>

        <Container className="relative z-10">
          {/* Breadcrumbs */}
          <div className="flex items-center text-blue-200 text-sm font-medium mb-6">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Featured Cars</span>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight drop-shadow-md">
              Featured Collection
            </h1>
            <p className="text-lg md:text-xl text-blue-100 font-light leading-relaxed">
              Explore our hand-picked selection of premium, verified vehicles. These standout cars offer the perfect blend of performance, luxury, and value.
            </p>
          </div>
        </Container>
      </div>
      
      {/* Grid Section */}
      <Container className="relative z-20 -mt-10">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-10">
          <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-6">
            <h2 className="text-2xl font-bold text-gray-900">Showing {featuredCars.length} Vehicles</h2>
            {/* Placeholder for future filtering/sorting */}
            <span className="text-sm text-gray-500 bg-gray-100 px-4 py-2 rounded-lg font-medium">Sorted by: Top Rated</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default FeaturedCars;