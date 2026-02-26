import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Container from '../components/layout/Container';
import { mockVehicles } from '../data/mockVehicles';
import Button from '../components/ui/Button';

const VehicleDetails = () => {
  const { id } = useParams();
  const vehicle = mockVehicles.find((v) => v.id === id);

  const [activeIndex, setActiveIndex] = useState(0);
  const [showCallModal, setShowCallModal] = useState(false);
  const [showVisitModal, setShowVisitModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', date: '', time: '' });

  const WHATSAPP_NUMBER = "917978456529";

  useEffect(() => {
    if (vehicle) {
      setActiveIndex(0);
    }
  }, [vehicle]);

  if (!vehicle) {
    return (
      <Container className="py-24 text-center ">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Vehicle Not Found</h2>
        <Link to="/inventory" className="text-blue-600 font-medium hover:underline">
          &larr; Back to Inventory
        </Link>
      </Container>
    );
  }

  const displayImages =
    vehicle.allImages?.length > 0
      ? vehicle.allImages
      : [vehicle.imageUrl];

  const activeImage = displayImages[activeIndex];

  const nextImage = () => {
    setActiveIndex((prev) => (prev + 1) % displayImages.length);
  };

  const prevImage = () => {
    setActiveIndex((prev) =>
      prev === 0 ? displayImages.length - 1 : prev - 1
    );
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleWhatsAppSubmit = (e, type) => {
    e.preventDefault();

    const carInfo = `${vehicle.year} ${vehicle.make} ${vehicle.model} (${formatCurrency(vehicle.price)})`;

    let message =
      type === 'call'
        ? `*New Callback Request!*\n\n🚗 *Car:* ${carInfo}\n👤 *Name:* ${formData.name}\n📞 *Phone:* ${formData.phone}`
        : `*New Visit Scheduled!*\n\n🚗 *Car:* ${carInfo}\n👤 *Name:* ${formData.name}\n📞 *Phone:* ${formData.phone}\n📅 *Date:* ${formData.date}\n⏰ *Time:* ${formData.time}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    setShowCallModal(false);
    setShowVisitModal(false);
    setFormData({ name: '', phone: '', date: '', time: '' });
  };

  const inputStyle =
    "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none mb-4";

  return (
    <Container className="py-8 relative pt-20">
      <div className="mb-6">
        <Link to="/inventory" className="text-blue-600 hover:underline flex items-center text-sm font-medium">
          &larr; Back to Inventory
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex flex-col lg:flex-row">

          {/* -------- LEFT: MODERN GALLERY -------- */}
          <div className="lg:w-3/5 p-6 bg-gray-50 border-r border-gray-100">
            <div className="flex flex-col lg:flex-row gap-4">

              {/* Desktop Thumbnails */}
              {displayImages.length > 1 && (
                <div className="hidden lg:flex flex-col gap-3 w-24">
                  {displayImages.map((img, index) => (
                    <div
                      key={index}
                      onClick={() => setActiveIndex(index)}
                      className={`h-20 w-24 rounded-xl overflow-hidden cursor-pointer border-2 transition-all duration-300 ${
                        activeIndex === index
                          ? "border-blue-600 scale-105 shadow-lg"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img src={img} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}

              {/* Main Image */}
              <div className="flex-1 relative rounded-2xl overflow-hidden shadow-lg group">
                <img
                  src={activeImage}
                  alt={`${vehicle.make} ${vehicle.model}`}
                  className="w-full h-[450px] object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Arrows */}
                {displayImages.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white shadow-md p-2 rounded-full"
                    >
                      ‹
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white shadow-md p-2 rounded-full"
                    >
                      ›
                    </button>

                    {/* Counter */}
                    <div className="absolute bottom-4 right-4 bg-black/60 text-white text-sm px-3 py-1 rounded-full">
                      {activeIndex + 1} / {displayImages.length}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Mobile Thumbnails */}
            {displayImages.length > 1 && (
              <div className="flex lg:hidden gap-3 mt-4 overflow-x-auto pb-2">
                {displayImages.map((img, index) => (
                  <div
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`h-20 w-28 flex-shrink-0 rounded-lg overflow-hidden cursor-pointer border-2 ${
                      activeIndex === index
                        ? "border-blue-600 shadow-md"
                        : "border-transparent opacity-60"
                    }`}
                  >
                    <img src={img} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* -------- RIGHT COLUMN -------- */}
          <div className="lg:w-2/5 p-8 flex flex-col">
            <div className="mb-2 text-sm text-gray-500 uppercase tracking-wider font-bold">
              {vehicle.make}
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
              {vehicle.year} {vehicle.model}
            </h1>

            <p className="text-3xl font-bold text-blue-600 mb-6 pb-6 border-b border-gray-100">
              {formatCurrency(vehicle.price)}
            </p>

            <div className="space-y-4 mb-8 flex-grow">
              <div className="flex justify-between py-3 border-b border-gray-50">
                <span>Mileage</span>
                <span className="font-bold">
                  {Number(vehicle.mileage).toLocaleString()} km
                </span>
              </div>

              <div className="flex justify-between py-3 border-b border-gray-50">
                <span>Year</span>
                <span className="font-bold">{vehicle.year}</span>
              </div>

              <div className="flex justify-between py-3 border-b border-gray-50">
                <span>Dealer</span>
                <span className="font-bold">{vehicle.dealer}</span>
              </div>
            </div>

            <div className="space-y-3 mt-auto">
              <Button onClick={() => setShowCallModal(true)} className="w-full text-lg">
                Call Us
              </Button>

              <Button onClick={() => setShowVisitModal(true)} variant="outline" className="w-full text-lg border-2">
                Schedule a Visit
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default VehicleDetails;