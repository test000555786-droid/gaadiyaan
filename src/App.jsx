import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AppRoutes from './routes/AppRoutes';
import { CarProvider } from './context/CarContext';

function App() {
  return (
    <CarProvider>
      {/* Changed bg-gray-50 to bg-g-bg */}
      <div className="flex flex-col min-h-screen bg-g-bg text-gray-900 font-sans">
        <Navbar />
        <main className="flex-grow ">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </CarProvider>
  );
}

export default App;