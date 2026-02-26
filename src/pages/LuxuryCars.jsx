import { useCarContext } from '../context/CarContext';
import CarCard from '../components/ui/CarCard';
import Container from '../components/layout/Container';

const LuxuryCars = () => {
  const { luxuryCars } = useCarContext();

  return (
    <div className="bg-g-bg min-h-screen pt-12 pb-20">
      
      {/* Premium Dark Header */}
      <div className="bg-slate-900 py-16 mb-12 border-b-4 border-red-800">
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
              The Premium Collection
            </h1>
            <p className="text-xl text-gray-400 font-medium">
              Experience the pinnacle of automotive engineering. Browse our curated selection of premium, high-performance, and luxury vehicles.
            </p>
          </div>
        </Container>
      </div>

      {/* Grid of Luxury Cars */}
      <Container>
        {luxuryCars.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[2rem] shadow-sm border border-gray-100">
            <p className="text-2xl font-bold text-gray-400">No Premium vehicles currently available.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {luxuryCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
};

export default LuxuryCars;