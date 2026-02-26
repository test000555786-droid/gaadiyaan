import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import 'remixicon/fonts/remixicon.css'

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const checkAuth = () => setIsLoggedIn(localStorage.getItem('dealerLoggedIn') === 'true');
    checkAuth();
    window.addEventListener('auth-change', checkAuth);
    return () => window.removeEventListener('auth-change', checkAuth);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('dealerLoggedIn');
    setIsLoggedIn(false);
    navigate('/');
  };

  // FIXED: 100% transparent on top. No blur, no background colors.
  // When scrolled, it becomes a clean, solid/glassy white bar.
  const isAtTop = isHome && !scrolled;
  const navClass = `fixed w-full top-0 z-50 transition-all duration-300 ${
    isAtTop
      ? 'bg-transparent py-4' // Tighter padding, perfectly clear
      : 'bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm py-2'
  }`;

  const defaultTextColor = isAtTop ? 'text-white' : 'text-g-navy';

  // Hover and Active logic
  const navLinkStyle = ({ isActive }) => {
    const baseStyle = "text-sm font-bold transition-all duration-300 decoration-2 underline-offset-[6px]";
    if (isActive) {
      return `${baseStyle} text-g-red underline`;
    } else {
      return `${baseStyle} ${defaultTextColor} hover:text-g-red hover:underline`;
    }
  };

  return (
    <header className={navClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* FIXED: Removed min-h-[80px] so it tightly hugs the content */}
        <div className="flex justify-between items-center">
          
          {/* Logo Section */}
<div className="relative flex items-center h-full w-40 md:w-26"> 
  <Link 
    to="/" 
    className={`
  absolute 
  left-0 top-1/2 -translate-y-1/2
  md:-left-8 md:right-20
  transition-all duration-500 hover:scale-105 z-[60]
  ${
    isAtTop
      ? "md:-translate-y-4/9"
      : "md:-translate-y-[48%]"
  }
`}
  >
    <img 
      src="/logo2.png" 
      alt="Gaadiyaan Logo"
      className="
        h-30 sm:h-34 md:h-48
        w-auto object-contain drop-shadow-2xl max-w-none
      " 
    />
  </Link>
</div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center  ">
            <NavLink to="/" className={navLinkStyle}>Home</NavLink>
            <NavLink to="/all-cars" className={navLinkStyle}>Browse Cars</NavLink>
            <NavLink to="/luxury" className={navLinkStyle}>Premium Cars</NavLink>
            <NavLink to="/dealers" className={navLinkStyle}>Dealers</NavLink>
            <NavLink to="/about" className={navLinkStyle}>About</NavLink>
            <NavLink to="/contact" className={navLinkStyle}>Contact</NavLink>
          </nav>
          
          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <Link to="/dashboard" className={`text-sm font-bold transition-colors ${defaultTextColor} hover:text-g-red`}>Dashboard</Link>
                <button onClick={handleLogout} className="text-sm font-bold text-g-red hover:text-red-800 transition-colors">Logout</button>
                <Link to="/dashboard">
                  <button className="bg-red-700 hover:bg-red-800 text-white font-bold py-2 px-6 rounded-full shadow-lg transition-all duration-300">
                    List Your Car
                  </button>
                </Link>
              </>
            ) : (
              <Link to="/login">
                {/* FIXED: Dealer login button is explicitly red-700, pill-shaped */}
                <button className="text-sm flex items-center gap-2 gradient-animate text-white px-6 py-2 rounded-full cursor-pointer hover:scale-105 transition-all duration-300 shadow-lg font-bold"><i class="ri-user-line"></i>LogIn</button>
  
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`${defaultTextColor} focus:outline-none p-2 hover:text-g-red transition-colors`}>
              <svg className="h-8 w-8 drop-shadow-sm" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-g-bg/95 bg-white absolute w-full top-full left-0 transition-all shadow-xl rounded-b-2xl">
          <div className="px-4 pt-4 pb-8 space-y-2 flex flex-col">
            <NavLink to="/" onClick={() => setIsMobileMenuOpen(false)} className={({isActive}) => `block px-4 py-3 text-base font-bold rounded-xl transition-colors ${isActive ? 'text-g-red bg-white' : 'text-g-navy hover:text-g-red hover:bg-white/50'}`}>Home</NavLink>
            <NavLink to="/all-cars" onClick={() => setIsMobileMenuOpen(false)} className={({isActive}) => `block px-4 py-3 text-base font-bold rounded-xl transition-colors ${isActive ? 'text-g-red bg-white' : 'text-g-navy hover:text-g-red hover:bg-white/50'}`}>Browse Cars</NavLink>
            <NavLink to="/luxury" onClick={() => setIsMobileMenuOpen(false)} className={({isActive}) => `block px-4 py-3 text-base font-bold rounded-xl transition-colors ${isActive ? 'text-red-800 bg-white shadow-sm' : 'text-slate-900 hover:text-red-800 hover:bg-white/50'}`}>Premium Collection</NavLink>
            <NavLink to="/dealers" onClick={() => setIsMobileMenuOpen(false)} className={({isActive}) => `block px-4 py-3 text-base font-bold rounded-xl transition-colors ${isActive ? 'text-g-red bg-white' : 'text-g-navy hover:text-g-red hover:bg-white/50'}`}>Dealers</NavLink>
            <NavLink to="/about" onClick={() => setIsMobileMenuOpen(false)} className={({isActive}) => `block px-4 py-3 text-base font-bold rounded-xl transition-colors ${isActive ? 'text-g-red bg-white' : 'text-g-navy hover:text-g-red hover:bg-white/50'}`}>About</NavLink>
            <NavLink to="/contact" onClick={() => setIsMobileMenuOpen(false)} className={({isActive}) => `block px-4 py-3 text-base font-bold rounded-xl transition-colors ${isActive ? 'text-g-red bg-white' : 'text-g-navy hover:text-g-red hover:bg-white/50'}`}>Contact</NavLink>
            
            <div className="mt-6 pt-6 border-t border-g-highlight/20 flex flex-col gap-3 px-2">
              {isLoggedIn ? (
                <>
                  <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center text-g-red font-bold py-3 border-2 border-g-red/50 rounded-xl hover:bg-g-red/10 transition-colors">Dashboard</Link>
                  <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                    <button className="w-full bg-red-700 hover:bg-red-800 text-white font-bold py-3 rounded-xl shadow-md transition-all">List Your Car</button>
                  </Link>
                  <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="text-white bg-red-600 font-bold py-3 hover:bg-red-700 rounded-xl transition-colors">Logout</button>
                </>
              ) : (
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  <button className="w-full bg-red-700 hover:bg-red-800 text-white font-bold py-3 rounded-xl shadow-md transition-all">Dealer Login</button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;