import { Link } from 'react-router-dom';
import Container from './Container';

const Footer = () => {
  return (
    <footer className="bg-g-navy text-g-bg pt-16 pb-8 border-t border-g-navy">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1 space-y-6">
            {/* REBRANDED LOGO SECTION */}
            <Link to="/" className="text-2xl font-black tracking-tight text-white flex items-center gap-3">
              <div className="bg-white p-1 rounded-lg">
                <img src="/logo22.png" alt="Gaadiyaan Logo" className="h-20 md:h-48 w-auto object-contain" />
              </div>
              Gaadiyaan
            </Link>
            <p className="text-sm text-g-highlight leading-relaxed">
              Milengi Yahan. Revolutionizing the way you buy and sell used cars. Connect with top-rated local dealers and find your perfect ride today.
            </p>
            
            <form className="mt-4" onSubmit={(e) => e.preventDefault()}>
              <label className="text-sm font-semibold text-white mb-2 block">Subscribe to our newsletter</label>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="w-full bg-g-navy border border-g-highlight text-white rounded-l-xl px-4 py-2.5 focus:outline-none focus:border-g-base focus:ring-1 focus:ring-g-base transition-colors placeholder-g-highlight"
                  required
                />
                <button 
                  type="submit" 
                  className="bg-g-red hover:bg-red-700 text-white px-4 py-2.5 rounded-r-xl font-semibold transition-colors"
                >
                  Join
                </button>
              </div>
            </form>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Explore</h4>
            <ul className="space-y-4 text-sm font-medium text-g-highlight">
              <li><Link to="/all-cars" className="hover:text-g-base transition-colors">Browse All Cars</Link></li>
              <li><Link to="/featured" className="hover:text-g-base transition-colors">Featured Collection</Link></li>
              <li><Link to="/luxury" className="hover:text-g-base transition-colors">Premium Car Collection</Link></li>
              <li><Link to="/most-searched" className="hover:text-g-base transition-colors">Trending Vehicles</Link></li>
              <li><Link to="/dealers" className="hover:text-g-base transition-colors">Our Partner Dealers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-4 text-sm font-medium text-g-highlight">
              <li><Link to="/about" className="hover:text-g-base transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-g-base transition-colors">Contact & Support</Link></li>
              <li><Link to="/" className="hover:text-g-base transition-colors">Privacy Policy</Link></li>
              <li><Link to="/" className="hover:text-g-base transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Get in Touch</h4>
            <ul className="space-y-4 text-sm text-g-highlight">
              <li className="flex items-start gap-3">
                <span className="text-g-red text-lg">📍</span>
                <span>123 Auto Boulevard<br />Cuttack, Odisha</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-g-red text-lg">📞</span>
                <span>1-800-GAADIYAAN</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-g-red text-lg">✉️</span>
                <span>support@gaadiyaan.com</span>
              </li>
            </ul>

            <div className="mt-6 flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full border border-g-highlight flex items-center justify-center hover:bg-g-red hover:border-g-red hover:text-white text-g-highlight transition-all duration-300">
                 {/* SVG Icons removed for brevity, you can keep your existing ones! */}
                 <span className="font-bold">f</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-g-highlight flex items-center justify-center hover:bg-g-highlight hover:border-g-highlight hover:text-g-navy text-g-highlight transition-all duration-300">
                <span className="font-bold">X</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-g-highlight flex items-center justify-center hover:bg-g-highlight hover:border-g-highlight hover:text-g-navy text-g-highlight transition-all duration-300">
                <span className="font-bold">IG</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-g-highlight flex items-center justify-center hover:bg-g-highlight hover:border-g-highlight hover:text-g-navy text-g-highlight transition-all duration-300">
                <span className="font-bold">T</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-g-highlight/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-g-highlight">
            &copy; {new Date().getFullYear()} Gaadiyaan Marketplace. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6 text-sm font-medium text-g-highlight">
            <Link to="/login" className="hover:text-g-base transition-colors">Dealer Portal</Link>
            <span className="w-1 h-1 rounded-full bg-g-highlight"></span>
            <span>Made with <span className="text-g-red">❤️</span> for car lovers</span>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;