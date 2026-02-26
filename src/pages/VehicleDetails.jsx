import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Container from '../components/layout/Container';
import { useCarContext } from '../context/CarContext';

const VehicleDetails = () => {
  const { id } = useParams();
  const { cars } = useCarContext(); // Pulling from context so Admin edits show up here!
  
  // Find the specific vehicle
  const vehicle = cars.find((v) => v.id === id);

  // --- STATES ---
  const [activeImage, setActiveImage] = useState('');
  const [showCallModal, setShowCallModal] = useState(false);
  const [showVisitModal, setShowVisitModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', date: '', time: '' });

  // IMPORTANT: Replace this with your actual WhatsApp number (include country code, no + or spaces)
  // Example for India: "919876543210"
  const WHATSAPP_NUMBER = "+917978456529"; 

  // Initialize the first image when component loads
  useEffect(() => {
    if (vehicle) {
      const images = vehicle.allImages?.length > 0 ? vehicle.allImages : [vehicle.imageUrl];
      setActiveImage(images[0]);
    }
  }, [vehicle]);

  if (!vehicle) {
    return (
      <Container className="py-32 text-center min-h-screen bg-g-bg">
        <h2 className="text-3xl font-black text-slate-900 mb-4">Vehicle Not Found</h2>
        <Link to="/all-cars" className="text-red-800 font-bold hover:underline">&larr; Back to Inventory</Link>
      </Container>
    );
  }

  const displayImages = vehicle.allImages?.length > 0 ? vehicle.allImages : [vehicle.imageUrl];

  // --- SUBMIT HANDLERS (Send to WhatsApp) ---
  const handleWhatsAppSubmit = (e, type) => {
    e.preventDefault();
    
    let message = '';
    const carInfo = `${vehicle.year} ${vehicle.make} ${vehicle.model} (₹${vehicle.price.toLocaleString('en-IN')})`;

    if (type === 'call') {
      message = `*New Callback Request!*\n\n🚗 *Car:* ${carInfo}\n👤 *Name:* ${formData.name}\n📞 *Phone:* ${formData.phone}\n\nPlease call me back regarding this vehicle.`;
    } else if (type === 'visit') {
      message = `*New Visit Scheduled!*\n\n🚗 *Car:* ${carInfo}\n👤 *Name:* ${formData.name}\n📞 *Phone:* ${formData.phone}\n📅 *Date:* ${formData.date}\n⏰ *Time:* ${formData.time}\n\nI would like to schedule a visit to see this vehicle.`;
    }

    // Open WhatsApp
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    // Close modals and reset form
    setShowCallModal(false);
    setShowVisitModal(false);
    setFormData({ name: '', phone: '', date: '', time: '' });
  };

  const inputStyle = "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-red-800 outline-none mb-4 font-medium text-slate-900";

  return (
    <div className="bg-g-bg min-h-screen pt-28 pb-16">
      <Container className="relative">
        <div className="mb-6">
          <Link to="/all-cars" className="text-red-800 hover:text-red-900 flex items-center text-sm font-bold w-max transition-colors">
            <span className="mr-2">&larr;</span> Back to Inventory
          </Link>
        </div>

        <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-white overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            
            {/* LEFT COLUMN: IMAGE GALLERY */}
            <div className="lg:w-3/5 p-4 lg:p-6 bg-gray-50/50 border-r border-gray-100">
              <div className="aspect-w-16 aspect-h-10 md:aspect-h-9 rounded-2xl overflow-hidden bg-gray-200 mb-4 shadow-sm">
                <img src={activeImage} alt={`${vehicle.make} ${vehicle.model}`} className="w-full h-full object-cover" />
              </div>
              
              {displayImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  {displayImages.map((img, index) => (
                    <div 
                      key={index} 
                      onClick={() => setActiveImage(img)}
                      className={`h-20 w-32 flex-shrink-0 rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${activeImage === img ? 'border-red-800 opacity-100 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    >
                      <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: DETAILS & ACTIONS */}
            <div className="lg:w-2/5 p-8 flex flex-col">
              <div className="mb-2 text-sm text-gray-500 uppercase tracking-widest font-bold">
                {vehicle.make}
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-2 tracking-tight">
                {vehicle.year} {vehicle.model}
              </h1>
              
              {/* FIXED: Price is now red-800 and uses Rupee formatting */}
              <p className="text-3xl font-black text-red-800 mb-6 pb-6 border-b border-gray-100">
                ₹{vehicle.price.toLocaleString('en-IN')}
              </p>

              <div className="space-y-4 mb-8 flex-grow">
                <div className="flex justify-between py-3 border-b border-gray-50">
                  <span className="text-gray-500 font-medium">Mileage</span>
                  <span className="font-bold text-slate-900">{Number(vehicle.mileage).toLocaleString('en-IN')} km</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-50">
                  <span className="text-gray-500 font-medium">Year</span>
                  <span className="font-bold text-slate-900">{vehicle.year}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-50">
                  <span className="text-gray-500 font-medium">Dealer</span>
                  <span className="font-bold text-slate-900">{vehicle.dealer}</span>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="space-y-3 mt-auto">
                <button 
                  onClick={() => setShowCallModal(true)} 
                  className="w-full bg-red-800 hover:bg-red-900 text-white font-bold py-4 rounded-xl shadow-lg shadow-red-900/20 transition-all duration-300 text-lg"
                >
                  Call Us
                </button>
                <button 
                  onClick={() => setShowVisitModal(true)} 
                  className="w-full bg-transparent border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white font-bold py-3.5 rounded-xl transition-all duration-300 text-lg"
                >
                  Schedule a Visit
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* --- MODAL 1: CALL US (REQUEST CALLBACK) --- */}
        {showCallModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
              <div className="bg-red-800 p-6 text-white flex justify-between items-center">
                <h3 className="text-xl font-black">Request a Callback</h3>
                <button onClick={() => setShowCallModal(false)} className="text-white hover:text-red-200 text-2xl leading-none">&times;</button>
              </div>
              <form onSubmit={(e) => handleWhatsAppSubmit(e, 'call')} className="p-6">
                <p className="text-gray-600 mb-6 text-sm font-medium">Leave your details below and our team will call you back shortly regarding the {vehicle.make} {vehicle.model}.</p>
                
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Full Name</label>
                <input type="text" required placeholder="Your Name" className={inputStyle} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Mobile Number</label>
                <input type="tel" required placeholder="+91 98765 43210" className={inputStyle} value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                
                <button type="submit" className="w-full mt-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all flex justify-center items-center gap-2">
                  <span>Request via WhatsApp</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* --- MODAL 2: SCHEDULE A VISIT --- */}
        {showVisitModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
              <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
                <h3 className="text-xl font-black">Schedule a Visit</h3>
                <button onClick={() => setShowVisitModal(false)} className="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
              </div>
              <form onSubmit={(e) => handleWhatsAppSubmit(e, 'visit')} className="p-6">
                <p className="text-gray-600 mb-6 text-sm font-medium">Pick a date and time to come see the {vehicle.make} {vehicle.model} in person.</p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Date</label>
                    <input type="date" required className={inputStyle} value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Time</label>
                    <input type="time" required className={inputStyle} value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} />
                  </div>
                </div>

                <label className="block text-sm font-bold text-gray-700 mb-1.5">Full Name</label>
                <input type="text" required placeholder="Your Name" className={inputStyle} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Mobile Number</label>
                <input type="tel" required placeholder="+91 98765 43210" className={inputStyle} value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                
                <button type="submit" className="w-full mt-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all flex justify-center items-center gap-2">
                  <span>Confirm via WhatsApp</span>
                </button>
              </form>
            </div>
          </div>
        )}

      </Container>
    </div>
  );
};

export default VehicleDetails;