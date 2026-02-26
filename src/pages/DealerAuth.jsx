import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DealerAuth = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate successful login by saving a flag in local storage
    localStorage.setItem('dealerLoggedIn', 'true');
    
    // Dispatch an event so the Navbar instantly knows we logged in
    window.dispatchEvent(new Event('auth-change'));
    
    navigate('/dashboard');
  };

  // Modernized Input Style: Changed the focus ring from blue to red-800
  const inputStyle = "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-red-800 outline-none transition-all text-slate-900 font-medium";

  return (
    // FIXED: Added pt-32 to push it below the navbar, and bg-g-bg to match the theme
    <div className="min-h-screen flex items-center justify-center bg-g-bg pt-32 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Decorative background glows for a modern feel */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-red-800/5 rounded-full blur-3xl -translate-x-1/2"></div>
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-slate-900/5 rounded-full blur-3xl translate-x-1/2"></div>

      {/* Login Card */}
      <div className="max-w-md w-full bg-white p-8 sm:p-10 rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-white relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">
            {isLogin ? 'Dealer Portal' : 'Join Gaadiyaan'}
          </h2>
          <p className="text-gray-500 font-medium">
            {isLogin ? 'Manage your inventory and leads.' : 'Register your dealership to start listing cars.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Dealership Name</label>
                <input type="text" required className={inputStyle} placeholder="e.g. City Auto Sales" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Phone Number</label>
                <input type="tel" required className={inputStyle} placeholder="(555) 123-4567" />
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5">Email Address</label>
            <input type="email" required className={inputStyle} placeholder="admin@dealership.com" />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5">Password</label>
            <input type="password" required className={inputStyle} placeholder="••••••••" />
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">Confirm Password</label>
              <input type="password" required className={inputStyle} placeholder="••••••••" />
            </div>
          )}

          {isLogin && (
            <div className="flex items-center justify-between mt-2">
              <label className="flex items-center cursor-pointer group">
                <input type="checkbox" className="h-4 w-4 text-red-800 focus:ring-red-800 border-gray-300 rounded cursor-pointer" />
                <span className="ml-2 block text-sm font-bold text-gray-600 group-hover:text-slate-900 transition-colors">Remember me</span>
              </label>
              {/* Changed blue text to red-800 */}
              <button type="button" className="text-sm font-bold text-red-800 hover:text-red-900 transition-colors">
                Forgot password?
              </button>
            </div>
          )}

          {/* FIXED BUG: Explicitly styled the button so it is guaranteed to show up */}
          <button 
            type="submit" 
            className="w-full mt-6 bg-red-800 hover:bg-red-900 text-white font-bold py-4 px-4 rounded-xl shadow-lg shadow-red-900/20 transition-all duration-300"
          >
            {isLogin ? 'Sign In Securely' : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-gray-100 pt-6">
          <p className="text-sm text-gray-600 font-medium">
            {isLogin ? "Don't have an account yet?" : "Already have an account?"}
            {/* Changed blue text to red-800 */}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 font-bold text-red-800 hover:text-red-900 transition-colors"
            >
              {isLogin ? 'Apply here' : 'Sign in here'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default DealerAuth;