import { useState } from 'react';
import { useCarContext } from '../context/CarContext';

const DealerDashboard = () => {
  const { cars, dealers, addVehicle, deleteVehicle, updateVehicle, updateDealerProfile } = useCarContext();
  
  const loggedInDealerId = localStorage.getItem('currentDealerId') || 'd1';
  const dealerProfile = dealers.find(d => d.id === loggedInDealerId);
  
  const dealerName = dealerProfile ? dealerProfile.name : 'City Auto Sales';
  const myCars = cars.filter(car => car.dealer === dealerName);

  // --- MODAL STATES ---
  const [showAddModal, setShowAddModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // --- PROFILE EDIT FORM STATE ---
  const [profileForm, setProfileForm] = useState({
    name: dealerProfile?.name || '',
    location: dealerProfile?.location || '',
    email: dealerProfile?.email || '',
    phone: dealerProfile?.phone || '',
    logo: dealerProfile?.logo || '' 
  });

  const handleLogoChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setProfileForm(prev => ({ ...prev, logo: URL.createObjectURL(file) }));
    }
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    updateDealerProfile(loggedInDealerId, profileForm);
    setShowProfileModal(false);
  };

  // --- CAR ADD/EDIT FORM STATE ---
  // Added fuelType and transmission defaults here
  const [newCarForm, setNewCarForm] = useState({ 
    make: '', model: '', year: '', price: '', mileage: '', 
    fuelType: 'Petrol', transmission: 'Automatic', imageUrl: '' 
  });

  // Handler for selecting vehicle image from gallery
  const handleCarImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const blobUrl = URL.createObjectURL(file);
      setNewCarForm(prev => ({ ...prev, imageUrl: blobUrl }));
    }
  };

  const handleEditClick = (car) => {
    setEditingId(car.id);
    setNewCarForm({
      make: car.make,
      model: car.model,
      year: car.year,
      price: car.price,
      mileage: car.mileage,
      fuelType: car.fuelType || 'Petrol',
      transmission: car.transmission || 'Automatic',
      imageUrl: car.imageUrl
    });
    setShowAddModal(true);
  };

  const closeModal = () => {
    setShowAddModal(false);
    setEditingId(null);
    setNewCarForm({ make: '', model: '', year: '', price: '', mileage: '', fuelType: 'Petrol', transmission: 'Automatic', imageUrl: '' });
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    
    const premiumBrands = ['BMW', 'Mercedes-Benz', 'Audi', 'Porsche', 'Lexus', 'Land Rover', 'Jaguar', 'Tesla'];
    const isPremium = premiumBrands.includes(newCarForm.make) || Number(newCarForm.price) >= 3000000;

    const carData = {
      ...newCarForm,
      dealer: dealerName,
      year: Number(newCarForm.year),
      price: Number(newCarForm.price),
      mileage: Number(newCarForm.mileage),
      isPremium: isPremium,
      imageUrl: newCarForm.imageUrl || 'https://via.placeholder.com/800x600/EEEEEE/991B1B?text=Gaadiyaan+Listing' 
    };

    if (editingId) {
      updateVehicle(editingId, carData);
    } else {
      addVehicle(carData);
    }
    
    closeModal();
  };

  const inputStyle = "w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 mt-1.5 focus:ring-2 focus:ring-red-800 outline-none text-slate-900 font-medium";

  return (
    <div className="bg-g-bg min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Dealer Profile Card --- */}
        <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-white mb-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-6 flex-grow">
              <img src={dealerProfile?.logo} alt={`${dealerProfile?.name} Logo`} className="w-24 h-24 rounded-full object-cover border-4 border-gray-100 shadow-inner shrink-0" />
              <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">{dealerProfile?.name}</h1>
                <p className="text-gray-600 font-medium flex items-center gap-2 mb-1"><span>📍</span> {dealerProfile?.location}</p>
                <p className="text-sm text-gray-500 font-medium flex items-center gap-2"><span>✉️</span> {dealerProfile?.email} • <span>📞</span> {dealerProfile?.phone}</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 shrink-0">
              <button onClick={() => setShowProfileModal(true)} className="bg-gray-100 hover:bg-gray-200 text-slate-900 font-bold py-3 px-6 rounded-xl transition-all flex items-center gap-2">✏️ Edit Profile</button>
              <button onClick={() => { setEditingId(null); setShowAddModal(true); }} className="bg-red-800 hover:bg-red-900 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-red-900/20 transition-all flex items-center gap-2"><span className="text-xl leading-none">+</span> List New Car</button>
            </div>
          </div>
        </div>

        {/* --- Inventory Table --- */}
        <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden mb-10">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-bold">
                  <th className="p-5">Vehicle</th>
                  <th className="p-5">Price</th>
                  <th className="p-5">Mileage</th>
                  <th className="p-5">Specs</th>
                  <th className="p-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {myCars.map(car => (
                  <tr key={car.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-5 flex items-center gap-4">
                      <img src={car.imageUrl} alt={car.model} className="w-20 h-14 rounded-lg object-contain shadow-sm bg-gray-100" />
                      <div>
                        <p className="font-bold text-slate-900">{car.year} {car.make} {car.model}</p>
                        {car.isPremium && <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full uppercase">Premium</span>}
                      </div>
                    </td>
                    <td className="p-5 font-bold text-red-800">₹{car.price.toLocaleString('en-IN')}</td>
                    <td className="p-5 text-sm text-gray-600 font-medium">{car.mileage.toLocaleString('en-IN')} km</td>
                    <td className="p-5 text-sm text-gray-600">{car.fuelType} • {car.transmission}</td>
                    <td className="p-5 text-right space-x-2">
                      <button onClick={() => handleEditClick(car)} className="text-sm font-bold text-slate-700 hover:text-slate-900 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors">Edit</button>
                      <button onClick={() => { if(window.confirm('Are you sure?')) deleteVehicle(car.id) }} className="text-sm font-bold text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg transition-colors">Remove</button>
                    </td>
                  </tr>
                ))}
                {myCars.length === 0 && (
                  <tr><td colSpan="6" className="p-12 text-center text-gray-500 font-medium text-lg">No active listings yet. Click "+ List New Car" to get started.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* --- ADD / EDIT CAR MODAL --- */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in fade-in zoom-in duration-200">
            
            <div className="bg-red-800 p-6 text-white flex justify-between items-center shrink-0">
              <h3 className="text-xl font-black flex items-center gap-2">
                <span>🚘</span> {editingId ? 'Edit Vehicle' : 'List New Vehicle'}
              </h3>
              <button onClick={closeModal} className="text-white hover:text-red-200 text-3xl leading-none">&times;</button>
            </div>
            
            <form onSubmit={handleAddSubmit} className="p-8 overflow-y-auto space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700">Make (Brand)</label>
                  <input type="text" required placeholder="e.g. BMW" className={inputStyle} value={newCarForm.make} onChange={e => setNewCarForm({...newCarForm, make: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700">Model</label>
                  <input type="text" required placeholder="e.g. 330i xDrive" className={inputStyle} value={newCarForm.model} onChange={e => setNewCarForm({...newCarForm, model: e.target.value})} />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700">Year</label>
                  <input type="number" required placeholder="2022" className={inputStyle} value={newCarForm.year} onChange={e => setNewCarForm({...newCarForm, year: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700">Price (₹)</label>
                  <input type="number" required placeholder="4500000" className={inputStyle} value={newCarForm.price} onChange={e => setNewCarForm({...newCarForm, price: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700">Mileage (km)</label>
                  <input type="number" required placeholder="15000" className={inputStyle} value={newCarForm.mileage} onChange={e => setNewCarForm({...newCarForm, mileage: e.target.value})} />
                </div>
              </div>

              {/* NEW: Fuel Type and Transmission Dropdowns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700">Fuel Type</label>
                  <select className={inputStyle} value={newCarForm.fuelType} onChange={e => setNewCarForm({...newCarForm, fuelType: e.target.value})}>
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700">Transmission</label>
                  <select className={inputStyle} value={newCarForm.transmission} onChange={e => setNewCarForm({...newCarForm, transmission: e.target.value})}>
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>
              
              {/* IMAGE GALLERY UPLOAD WITH PREVIEW */}
              <div className="pt-2">
                <label className="block text-sm font-bold text-gray-700 mb-2">Vehicle Image</label>
                
                <div className="flex flex-col sm:flex-row gap-4 items-center bg-gray-50 p-5 rounded-2xl border border-gray-100">
                  <div className="w-full sm:w-40 h-28 rounded-xl overflow-hidden bg-white border border-gray-200 shadow-inner flex items-center justify-center shrink-0">
                    {newCarForm.imageUrl ? (
                      <img src={newCarForm.imageUrl} alt="Car Preview" className="w-full h-full object-contain" />
                    ) : (
                      <div className="text-4xl text-gray-300">🚗</div>
                    )}
                  </div>

                  <div className="flex-grow text-center sm:text-left">
                    <p className="text-sm font-medium text-gray-600 mb-3">Please choose a high-quality photo from your device.</p>
                    <div className="relative inline-block cursor-pointer w-full sm:w-max">
                      <button type="button" className="bg-slate-900 hover:bg-black text-white text-xs font-bold py-2.5 px-5 rounded-lg flex items-center gap-2 transition-colors w-full justify-center">
                        📁 Select Image from Gallery
                      </button>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleCarImageChange} 
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 mt-8 pt-6 border-t border-gray-100 shrink-0">
                <button type="button" onClick={closeModal} className="flex-1 px-4 py-3.5 bg-gray-100 hover:bg-gray-200 text-slate-900 font-bold rounded-xl transition-colors">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-3.5 bg-red-800 hover:bg-red-900 text-white font-bold rounded-xl transition-colors shadow-lg shadow-red-900/20">
                  {editingId ? 'Save Changes' : 'Publish Listing'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* --- EDIT PROFILE MODAL --- */}
      {showProfileModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
              <h3 className="text-xl font-black flex items-center gap-2"><span>👤</span> Edit Dealership Profile</h3>
              <button onClick={() => setShowProfileModal(false)} className="text-gray-400 hover:text-white text-3xl leading-none">&times;</button>
            </div>
            <form onSubmit={handleProfileSubmit} className="p-8 space-y-4">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                <img src={profileForm.logo} alt="Preview" className="w-20 h-20 rounded-full object-cover border-4 border-gray-100 shadow-inner" />
                <div className="flex-grow">
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Change Dealership Logo</label>
                  <div className="relative w-max cursor-pointer">
                    <button type="button" className="bg-g-navy hover:bg-black text-white text-xs font-bold py-2.5 px-4 rounded-lg flex items-center gap-2">📁 Select from Gallery</button>
                    <input type="file" accept="image/*" onChange={handleLogoChange} className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" />
                  </div>
                </div>
              </div>
              <div><label className="block text-sm font-bold text-gray-700">Dealership Name</label><input type="text" required className={inputStyle} value={profileForm.name} onChange={e => setProfileForm({...profileForm, name: e.target.value})} /></div>
              <div><label className="block text-sm font-bold text-gray-700">Dealership Location</label><input type="text" required className={inputStyle} value={profileForm.location} onChange={e => setProfileForm({...profileForm, location: e.target.value})} /></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="block text-sm font-bold text-gray-700">Contact Email</label><input type="email" required className={inputStyle} value={profileForm.email} onChange={e => setProfileForm({...profileForm, email: e.target.value})} /></div>
                <div><label className="block text-sm font-bold text-gray-700">Phone Number</label><input type="tel" required className={inputStyle} value={profileForm.phone} onChange={e => setProfileForm({...profileForm, phone: e.target.value})} /></div>
              </div>
              <div className="flex gap-3 mt-8 pt-4 border-t border-gray-100"><button type="button" onClick={() => setShowProfileModal(false)} className="flex-1 px-4 py-3.5 bg-gray-100 hover:bg-gray-200 text-slate-900 font-bold rounded-xl transition-colors">Cancel</button><button type="submit" className="flex-1 px-4 py-3.5 bg-red-800 hover:bg-red-900 text-white font-bold rounded-xl transition-colors shadow-lg">Save Profile Changes</button></div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default DealerDashboard;