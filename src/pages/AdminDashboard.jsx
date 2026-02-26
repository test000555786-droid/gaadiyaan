import { useState } from 'react';
import { useCarContext } from '../context/CarContext';

const AdminDashboard = () => {
  const { 
    cars, dealers, 
    toggleFeatured, toggleMostSearched, deleteVehicle, updateVehicle,
    toggleDealerStatus, deleteDealer 
  } = useCarContext();

  const [activeTab, setActiveTab] = useState('inventory'); // 'inventory' or 'dealers'
  
  // NEW STATES: For drilling down into a dealer's listings and editing cars
  const [selectedDealer, setSelectedDealer] = useState(null); 
  const [editingCar, setEditingCar] = useState(null);

  // Derived variable to get the cars for the specific dealer being viewed
  const dealerCars = selectedDealer 
    ? cars.filter(car => car.dealer === selectedDealer.name) 
    : [];

  // Handle Save Edit
  const handleEditSubmit = (e) => {
    e.preventDefault();
    updateVehicle(editingCar.id, editingCar);
    setEditingCar(null); // Close modal
  };

  const inputStyle = "w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 mt-1 mb-4 focus:ring-2 focus:ring-red-800 outline-none transition-all";

  return (
    <div className="bg-[#F4E9D8] min-h-screen pb-20 pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Master Admin Panel</h1>
            <p className="text-gray-600 mt-2 font-medium">Manage Gaadiyaan's inventory, dealers, and front-page features.</p>
          </div>
          
          <div className="flex bg-white rounded-xl p-1 shadow-sm border border-gray-200 w-max">
            <button 
              onClick={() => { setActiveTab('inventory'); setSelectedDealer(null); }}
              className={`px-6 py-2.5 rounded-lg font-bold text-sm transition-all ${activeTab === 'inventory' ? 'bg-red-800 text-white shadow-md' : 'text-gray-500 hover:text-red-800'}`}
            >
              Vehicle Inventory
            </button>
            <button 
              onClick={() => setActiveTab('dealers')}
              className={`px-6 py-2.5 rounded-lg font-bold text-sm transition-all ${activeTab === 'dealers' ? 'bg-red-800 text-white shadow-md' : 'text-gray-500 hover:text-red-800'}`}
            >
              Dealer Accounts
            </button>
          </div>
        </div>

        {/* --- TAB 1: ALL INVENTORY --- */}
        {activeTab === 'inventory' && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-bold">
                    <th className="p-5">Vehicle Details</th>
                    <th className="p-5">Dealer</th>
                    <th className="p-5 text-center">Featured Frontpage</th>
                    <th className="p-5 text-center">Most Searched</th>
                    <th className="p-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {cars.map(car => (
                    <tr key={car.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="p-5 flex items-center gap-4">
                        <img src={car.imageUrl} alt={car.model} className="w-16 h-12 rounded-lg object-cover shadow-sm" />
                        <div>
                          <p className="font-bold text-slate-900">{car.year} {car.make} {car.model}</p>
                          <p className="text-sm font-bold text-red-800">${car.price.toLocaleString()}</p>
                        </div>
                      </td>
                      <td className="p-5 text-sm font-medium text-gray-600">{car.dealer}</td>
                      <td className="p-5 text-center">
                        <button onClick={() => toggleFeatured(car.id)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${car.isFeatured ? 'bg-red-800' : 'bg-gray-300'}`}>
                          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${car.isFeatured ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                      </td>
                      <td className="p-5 text-center">
                        <button onClick={() => toggleMostSearched(car.id)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${car.isMostSearched ? 'bg-slate-900' : 'bg-gray-300'}`}>
                          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${car.isMostSearched ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                      </td>
                      <td className="p-5 text-right space-x-2">
                        <button onClick={() => deleteVehicle(car.id)} className="text-sm font-bold text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- TAB 2: DEALERS (List View OR Drill-down View) --- */}
        {activeTab === 'dealers' && !selectedDealer && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-bold">
                    <th className="p-5">Dealership Name</th>
                    <th className="p-5">Contact Info</th>
                    <th className="p-5 text-center">Active Listings</th>
                    <th className="p-5 text-center">Account Status</th>
                    <th className="p-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {dealers.map(dealer => (
                    <tr key={dealer.id} className={`transition-colors ${dealer.status === 'paused' ? 'bg-gray-50/80 opacity-80' : 'hover:bg-gray-50/50'}`}>
                      <td className="p-5 font-bold text-slate-900">{dealer.name}</td>
                      <td className="p-5">
                        <p className="text-sm font-medium text-gray-900">{dealer.email}</p>
                        <p className="text-sm text-gray-500">{dealer.phone}</p>
                      </td>
                      <td className="p-5 text-center font-bold text-slate-900">{dealer.listings}</td>
                      <td className="p-5 text-center">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${dealer.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                          {dealer.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="p-5 text-right space-x-2">
                        {/* View Button to drill down */}
                        <button onClick={() => setSelectedDealer(dealer)} className="text-sm font-bold text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors">View</button>
                        <button onClick={() => toggleDealerStatus(dealer.id)} className="text-sm font-bold text-slate-900 hover:text-slate-700 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg transition-colors">
                          {dealer.status === 'active' ? 'Pause' : 'Activate'}
                        </button>
                        <button onClick={() => { if(window.confirm(`Delete ${dealer.name} and ALL their cars?`)) { deleteDealer(dealer.id); } }} className="text-sm font-bold text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- DEALER SPECIFIC INVENTORY VIEW --- */}
        {activeTab === 'dealers' && selectedDealer && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden p-6">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
              <div>
                <button onClick={() => setSelectedDealer(null)} className="text-sm font-bold text-gray-500 hover:text-red-800 mb-2 transition-colors">&larr; Back to all dealers</button>
                <h2 className="text-2xl font-bold text-slate-900">{selectedDealer.name}'s Inventory</h2>
              </div>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${selectedDealer.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                Account {selectedDealer.status.toUpperCase()}
              </span>
            </div>

            {dealerCars.length === 0 ? (
              <p className="text-center text-gray-500 py-10">This dealer has no active listings.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {dealerCars.map(car => (
                  <div key={car.id} className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                    <img src={car.imageUrl} alt={car.model} className="w-full h-40 object-cover bg-gray-100" />
                    <div className="p-4">
                      <p className="font-bold text-slate-900 line-clamp-1">{car.year} {car.make} {car.model}</p>
                      <p className="text-lg font-bold text-red-800 mb-2">${car.price.toLocaleString()}</p>
                      <p className="text-xs text-gray-500 mb-4">{car.mileage.toLocaleString()} miles • {car.fuelType}</p>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setEditingCar(car)}
                          className="flex-1 bg-gray-100 hover:bg-gray-200 text-slate-900 font-bold py-2 rounded-lg text-sm transition-colors"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => { if(window.confirm('Delete this listing?')) { deleteVehicle(car.id); } }}
                          className="flex-1 bg-red-50 hover:bg-red-100 text-red-700 font-bold py-2 rounded-lg text-sm transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

      {/* --- EDIT CAR MODAL --- */}
      {editingCar && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
              <h3 className="text-xl font-bold">Edit Listing</h3>
              <button onClick={() => setEditingCar(null)} className="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
            </div>
            
            <form onSubmit={handleEditSubmit} className="p-6">
              <label className="block text-sm font-bold text-gray-700">Vehicle Name</label>
              <input type="text" className="w-full bg-gray-100 border border-gray-200 rounded-lg px-4 py-2 mt-1 mb-4 text-gray-500 outline-none" value={`${editingCar.year} ${editingCar.make} ${editingCar.model}`} disabled />
              
              <label className="block text-sm font-bold text-gray-700">Price ($)</label>
              <input 
                type="number" 
                required 
                className={inputStyle} 
                value={editingCar.price} 
                onChange={e => setEditingCar({...editingCar, price: Number(e.target.value)})} 
              />
              
              <label className="block text-sm font-bold text-gray-700">Mileage</label>
              <input 
                type="number" 
                required 
                className={inputStyle} 
                value={editingCar.mileage} 
                onChange={e => setEditingCar({...editingCar, mileage: Number(e.target.value)})} 
              />

              <div className="flex gap-3 mt-4">
                <button type="button" onClick={() => setEditingCar(null)} className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-slate-900 font-bold rounded-xl transition-colors">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-3 bg-red-800 hover:bg-red-900 text-white font-bold rounded-xl transition-colors shadow-lg">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;