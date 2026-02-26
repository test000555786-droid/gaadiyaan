import { Link } from 'react-router-dom';
import Container from '../components/layout/Container';
import Button from '../components/ui/Button';

const About = () => {
  return (
    // Added pt-28 to ensure it sits nicely below your transparent navbar
    <div className="bg-g-bg min-h-screen pt-28 pb-10">
      
      {/* Hero Section */}
      <div className="py-16 md:py-20 border-b border-gray-200/50">
        <Container>
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
              Revolutionizing How You Buy Used Cars
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl font-medium">
              Gaadiyaan is the premier destination connecting car buyers with top-rated, certified local dealerships. We believe finding your perfect ride should be transparent, simple, and exciting.
            </p>
          </div>
        </Container>
      </div>

      {/* Stats Section - Updated to Red-800 */}
      <Container className="py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-200">
          <div>
            <p className="text-4xl font-black text-red-800 mb-2">500+</p>
            <p className="text-gray-500 font-bold tracking-wide uppercase text-sm">Verified Dealers</p>
          </div>
          <div>
            <p className="text-4xl font-black text-red-800 mb-2">15k+</p>
            <p className="text-gray-500 font-bold tracking-wide uppercase text-sm">Cars Listed</p>
          </div>
          <div>
            <p className="text-4xl font-black text-red-800 mb-2">50k+</p>
            <p className="text-gray-500 font-bold tracking-wide uppercase text-sm">Happy Buyers</p>
          </div>
          <div>
            <p className="text-4xl font-black text-red-800 mb-2">4.9/5</p>
            <p className="text-gray-500 font-bold tracking-wide uppercase text-sm">Average Rating</p>
          </div>
        </div>
      </Container>

      {/* Core Values Section - Updated icons to match the Red theme */}
      <div className="py-16">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-900">Why Choose Gaadiyaan?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-white transition-transform hover:-translate-y-1 duration-300">
              <div className="w-14 h-14 bg-red-50 text-red-800 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm border border-red-100">🛡️</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Trusted Dealerships</h3>
              <p className="text-gray-600 font-medium leading-relaxed">Every dealer on our platform goes through a rigorous vetting process to ensure you get the best quality vehicles and service.</p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-white transition-transform hover:-translate-y-1 duration-300">
              <div className="w-14 h-14 bg-red-50 text-red-800 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm border border-red-100">⚡</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Seamless Experience</h3>
              <p className="text-gray-600 font-medium leading-relaxed">Advanced filtering, high-quality images, and direct dealer communication make finding your next car incredibly fast.</p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-white transition-transform hover:-translate-y-1 duration-300">
              <div className="w-14 h-14 bg-red-50 text-red-800 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm border border-red-100">🤝</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Dealer Empowerment</h3>
              <p className="text-gray-600 font-medium leading-relaxed">We provide local dealerships with cutting-edge tools to manage their inventory and connect with high-intent local buyers.</p>
            </div>
          </div>
        </Container>
      </div>

      {/* FIXED CTA Section */}
      <Container className="py-20">
        {/* Placed inside a white card to make the centering obvious and premium */}
        <div className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-white p-12 text-center max-w-4xl mx-auto flex flex-col items-center justify-center">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8">Ready to get started?</h2>
          
          <div className="flex justify-center w-full">
            <Link to="/login">
              {/* Changed variant to primary so it gets the red-800 background */}
              <Button
  className="text-lg flex items-center justify-center gap-2 gradient-animate text-white px-12 py-4 rounded-full cursor-pointer hover:scale-105 transition-all duration-300 shadow-lg font-bold"
>
  Join as a Dealer
</Button>
            </Link>
          </div>
          
        </div>
      </Container>

    </div>
  );
};

export default About;