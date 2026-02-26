import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from '../components/layout/Container';
import { mockVehicles } from '../data/mockVehicles';
import Button from '../components/ui/Button';

const DealerDashboard = () => {
  const navigate = useNavigate();
  
  // Protect route: Redirect to login if not authenticated
  if (localStorage.getItem('dealerLoggedIn') !== 'true') {
    navigate('/login');
    return null;
  }

  const [inventory, setInventory] = useState(
    mockVehicles.filter(v => v.dealer === 'City Auto Sales')
  );
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newVehicle, setNewVehicle] = useState({ make: '', model: '', year: '', price: '', mileage: '' });
  
  // NEW STATE: Manage up to 6 uploaded images
  const [selectedImages, setSelectedImages] = useState([]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    
    // Check limit
    if (selectedImages.length + files.length > 6) {
      alert('You can only upload a maximum of 6 images.');
      return;
    }

    // Create temporary local URLs for previewing the selected files
    const newImageUrls = files.map(file => URL.createObjectURL(file));
    setSelectedImages([...selectedImages, ...newImageUrls]);
  };

  const removeImage = (indexToRemove) => {
    setSelectedImages(selectedImages.filter((_, index) => index !== indexToRemove));
  };

  const handleDelete = (id) => {
    setInventory(inventory.filter(vehicle => vehicle.id !== id));
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    
    // Use the first uploaded image as the main thumbnail, or a fallback if none provided
    const mainImage = selectedImages.length > 0 
      ? selectedImages[0] 
      : 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800';

    const carToAdd = {
      ...newVehicle,
      id: Date.now().toString(),
      dealer: 'City Auto Sales',
      imageUrl: mainImage,
      allImages: selectedImages // Save all images in the object
    };
    
    setInventory([carToAdd, ...inventory]);
    setShowAddForm(false);
    setNewVehicle({ make: '', model: '', year: '', price: '', mileage: '' });
    setSelectedImages([]); // Clear images
  };

  const inputStyle = "w-full border-gray-300 rounded-xl shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3 border outline-none";

  return (
    <Container className="py-12 min-h-screen">
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Dealer Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your active vehicle listings.</p>
        </div>
        <Button onClick={() => setShowAddForm(!showAddForm)} variant={showAddForm ? 'outline' : 'primary'}>
          {showAddForm ? 'Cancel Listing' : '+ List New Car'}
        </Button>
      </div>

      {showAddForm && (
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 mb-10">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">List Your Car</h2>
          <form onSubmit={handleAddSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Make / Brand</label>
                <input type="text" placeholder="e.g. Toyota" required value={newVehicle.make} onChange={e => setNewVehicle({...newVehicle, make: e.target.value})} className={inputStyle} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Model</label>
                <input type="text" placeholder="e.g. Camry SE" required value={newVehicle.model} onChange={e => setNewVehicle({...newVehicle, model: e.target.value})} className={inputStyle} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Year</label>
                <input type="number" placeholder="e.g. 2023" required value={newVehicle.year} onChange={e => setNewVehicle({...newVehicle, year: e.target.value})} className={inputStyle} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Price ($)</label>
                <input type="number" placeholder="e.g. 25000" required value={newVehicle.price} onChange={e => setNewVehicle({...newVehicle, price: e.target.value})} className={inputStyle} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Mileage (km)</label>
                <input type="number" placeholder="e.g. 45000" required value={newVehicle.mileage} onChange={e => setNewVehicle({...newVehicle, mileage: e.target.value})} className={inputStyle} />
              </div>
            </div>

            {/* --- IMAGE UPLOAD SECTION --- */}
            <div className="border-t border-gray-100 pt-6 mt-6">
              <div className="flex justify-between items-center mb-4">
                <label className="block text-sm font-semibold text-gray-700">Vehicle Images ({selectedImages.length}/6)</label>
                <span className="text-xs text-gray-500">First image will be the cover photo</span>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {/* Image Previews */}
                {selectedImages.map((src, index) => (
                  <div key={index} className="relative aspect-w-4 aspect-h-3 rounded-xl overflow-hidden border border-gray-200 group">
                    <img src={src} alt="Preview" className="w-full h-full object-cover" />
                    <button 
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 flex items-center justify-center text-xs font-bold shadow-md hover:bg-red-700"
                    >
                      ✕
                    </button>
                    {index === 0 && (
                      <span className="absolute bottom-0 left-0 right-0 bg-blue-600/80 text-white text-[10px] font-bold text-center py-1">COVER</span>
                    )}
                  </div>
                ))}

                {/* Upload Button Block */}
                {selectedImages.length < 6 && (
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 transition cursor-pointer min-h-[120px]">
                    <span className="text-2xl text-gray-400 mb-1">+</span>
                    <span className="text-xs font-medium text-gray-500">Add Image</span>
                    <input 
                      type="file" 
                      multiple 
                      accept="image/*" 
                      className="hidden" 
                      onChange={handleImageUpload}
                    />
                  </label>
                )}
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button type="submit" variant="primary">Publish Listing</Button>
            </div>
          </form>
        </div>
      )}

      {/* Inventory Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Vehicle</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Year</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Mileage</th>
              <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {inventory.length === 0 ? (
              <tr><td colSpan="5" className="px-6 py-12 text-center text-gray-500">No active listings yet. Click "+ List New Car" to get started.</td></tr>
            ) : (
              inventory.map((vehicle) => (
                <tr key={vehicle.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-16 flex-shrink-0 bg-gray-200 rounded overflow-hidden mr-4">
                        <img src={vehicle.imageUrl} alt="" className="h-full w-full object-cover" />
                      </div>
                      <div className="font-bold text-gray-900">{vehicle.make} {vehicle.model}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{vehicle.year}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-blue-600 font-bold">
                    ${Number(vehicle.price).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                    {Number(vehicle.mileage).toLocaleString()} km
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button 
                      onClick={() => handleDelete(vehicle.id)}
                      className="text-red-500 hover:text-red-700 font-bold px-3 py-1 rounded-md transition"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Container>
  );
};

export default DealerDashboard;