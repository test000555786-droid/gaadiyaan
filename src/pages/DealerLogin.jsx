import { useNavigate } from 'react-router-dom';
import Container from '../components/layout/Container';

const DealerLogin = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // In a real app, you'd validate credentials here.
    // For now, we simulate a successful login and redirect to the dashboard.
    navigate('/dashboard');
  };

  return (
    <Container className="py-16 flex justify-center ">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-sm border border-gray-200 ">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Dealer Portal Login</h1>
          <p className="text-gray-500 mt-2">Manage your inventory and leads.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input 
              type="email" 
              required
              defaultValue="admin@cityautosales.com"
              className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              required
              defaultValue="password123"
              className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
          >
            Sign In
          </button>
        </form>
      </div>
    </Container>
  );
};

export default DealerLogin;