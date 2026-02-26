import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCarContext } from "../context/CarContext";

const DealerAuth = () => {
  const navigate = useNavigate();

  // ✅ Pull dealers + addDealer from context
  const { dealers, addDealer } = useCarContext();

  const [isLogin, setIsLogin] = useState(true);

  // ✅ Updated form state (added location)
  const [authForm, setAuthForm] = useState({
    dealerName: "",
    location: "",
    phone: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    let loggedInDealerId = null;

    if (!isLogin) {
      // SIGN UP FLOW
      const newDealerId = `d-${Date.now()}`;

      addDealer({
        id: newDealerId,
        name: authForm.dealerName,
        location: authForm.location,
        email: authForm.email,
        phone: authForm.phone,
      });

      loggedInDealerId = newDealerId;
    } else {
      // LOGIN FLOW (Mock verification)
      const matchingDealer = dealers.find(
        (d) => d.email === authForm.email
      );

      loggedInDealerId = matchingDealer
        ? matchingDealer.id
        : dealers[0]?.id; // fallback for demo
    }

    // ✅ Store dealer identity properly
    localStorage.setItem("dealerLoggedIn", "true");
    localStorage.setItem("currentDealerId", loggedInDealerId);

    window.dispatchEvent(new Event("auth-change"));
    navigate("/dashboard");
  };

  const inputStyle =
    "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-red-800 outline-none transition-all text-slate-900 font-medium";

  return (
    <div className="min-h-screen flex items-center justify-center bg-g-bg pt-32 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-red-800/5 rounded-full blur-3xl -translate-x-1/2"></div>
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-slate-900/5 rounded-full blur-3xl translate-x-1/2"></div>

      {/* Card */}
      <div className="max-w-md w-full bg-white p-8 sm:p-10 rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-white relative z-10">
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">
            {isLogin ? "Dealer Portal" : "Join Gaadiyaan"}
          </h2>
          <p className="text-gray-500 font-medium">
            {isLogin
              ? "Manage your inventory and leads."
              : "Register your dealership to start listing cars."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* SIGN UP FIELDS */}
          {!isLogin && (
            <>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                  Dealership Name
                </label>
                <input
                  type="text"
                  required
                  className={inputStyle}
                  value={authForm.dealerName}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, dealerName: e.target.value })
                  }
                  placeholder="e.g. City Auto Sales"
                />
              </div>

              {/* ✅ Mandatory Location Field */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                  Dealership Location
                </label>
                <input
                  type="text"
                  required
                  className={inputStyle}
                  value={authForm.location}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, location: e.target.value })
                  }
                  placeholder="e.g. Dwarka, New Delhi"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  className={inputStyle}
                  value={authForm.phone}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, phone: e.target.value })
                  }
                  placeholder="(555) 123-4567"
                />
              </div>
            </>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              className={inputStyle}
              value={authForm.email}
              onChange={(e) =>
                setAuthForm({ ...authForm, email: e.target.value })
              }
              placeholder="admin@dealership.com"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              className={inputStyle}
              value={authForm.password}
              onChange={(e) =>
                setAuthForm({ ...authForm, password: e.target.value })
              }
              placeholder="••••••••"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full mt-6 bg-red-800 hover:bg-red-900 text-white font-bold py-4 rounded-xl shadow-lg shadow-red-900/20 transition-all duration-300"
          >
            {isLogin ? "Sign In Securely" : "Create Account"}
          </button>
        </form>

        {/* Footer Toggle */}
        <div className="mt-8 text-center border-t border-gray-100 pt-6">
          <p className="text-sm text-gray-600 font-medium">
            {isLogin
              ? "Don't have an account yet?"
              : "Already have an account?"}

            <button
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 font-bold text-red-800 hover:text-red-900 transition-colors"
            >
              {isLogin ? "Apply here" : "Sign in here"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default DealerAuth;