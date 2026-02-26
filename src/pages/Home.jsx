import { useState } from "react";
import { Link } from "react-router-dom";
import { useCarContext } from "../context/CarContext";
import Hero from "../components/home/Hero";
import CarSlider from "../components/home/CarSlider";
import CarCard from "../components/ui/CarCard";
import Button from "../components/ui/Button";


const Home = () => {
 
  const { cars, featuredCars, mostSearchedCars, luxuryCars } = useCarContext();
 

  const [sort, setSort] = useState("newest");

  const sortedCars = [...cars].sort((a, b) => {
    if (sort === "price-low") return a.price - b.price;
    if (sort === "price-high") return b.price - a.price;
    return b.year - a.year;
  });

  const previewCars = sortedCars.slice(0, 6);

  /* ===========================
     ✅ NEW CONTACT LOGIC ADDED
  ============================ */

  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const WHATSAPP_NUMBER = "+917978456529"; // Change to real number with country code

  const handleDirectChat = () => {
    const message =
      "Hi Gaadiyaan team! I'm reaching out from the homepage.";
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const message = `*New Homepage Inquiry!*\n\n👤 *Name:* ${contactForm.name}\n✉️ *Email:* ${contactForm.email}\n📞 *Phone:* ${contactForm.phone}\n\n💬 *Message:*\n${contactForm.message}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
    setContactForm({ name: "", email: "", phone: "", message: "" });
  };

  const inputStyle =
    "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-red-800 outline-none transition-all font-medium text-slate-900";

  /* =========================== */

  return (
    <div className="min-h-screen bg-white">
      <Hero />

      <CarSlider
        title="Featured Cars"
        cars={featuredCars}
        viewAllLink="/featured"
      />

      {luxuryCars.length > 0 && (

  <div className="bg-slate-900 py-14 my-12 shadow-inner border-y-4 border-red-800">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <CarSlider
      title={
        <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 bg-[length:200%_200%] animate-goldShimmer bg-clip-text text-transparent ">
          The Premium Collection
        </span>
      }
      cars={luxuryCars}
      viewAllLink="/luxury"
      dark
    />

  </div>
</div>
)}

      {/* Browse All Cars Section */}
      <section className="py-20 bg-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Browse All Cars
          </h2>

          <select
            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-600 outline-none font-medium text-gray-700"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {previewCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link to="/all-cars">
            <Button
              variant="outline"
              className="px-8 py-3 rounded-2xl font-semibold border-2 border-red-800 text-red-800 hover:bg-red-800 hover:text-white transition-all duration-300"
            >
              Explore All Vehicles →
            </Button>
          </Link>
        </div>
      </section>

      <CarSlider
        title="Most Searched Cars"
        cars={mostSearchedCars}
        viewAllLink="/most-searched"
      />

      {/* Reviews Section (UNCHANGED) */}
      <section className="py-20 bg-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 overflow-x-auto pb-4 snap-x">
          {[1, 2, 3].map((review) => (
            <div
              key={review}
              className="bg-gray-50 p-8 rounded-2xl border border-gray-100 snap-center min-w-[300px]"
            >
              <div className="flex text-yellow-400 mb-4">★★★★★</div>
              <p className="text-gray-600 mb-6 italic">
                "Absolutely seamless experience. I found the perfect car within
                my budget, and the dealer was incredibly helpful. Highly
                recommend!"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-300 rounded-full overflow-hidden">
                  <img
                    src={`https://i.pravatar.cc/150?img=${review * 10}`}
                    alt="User"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Alex Johnson</h4>
                  <p className="text-sm text-gray-500">
                    Bought a 2021 Toyota Camry
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* ===========================
         ✅ UPDATED GET IN TOUCH SECTION
      ============================ */}

      <section className="py-20 bg-g-bg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
         
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
              Get in Touch
            </h2>

            <p className="text-lg text-gray-600 mb-10 font-medium leading-relaxed max-w-md">
              Have questions about a vehicle or need help financing? Our team is ready to assist you.
            </p>

            <div className="flex items-center gap-4 mb-10 bg-white p-4 rounded-2xl w-max shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-red-50 text-red-800 rounded-xl flex items-center justify-center text-xl shadow-sm border border-red-100">
                📞
              </div>
              <div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">
                  Dealer Support
                </p>
                <p className="text-lg font-black text-slate-900">
                  1-800-GAADIYAAN
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDirectChat}
              className="flex items-center gap-3 px-8 py-4 rounded-2xl font-bold border-2 border-slate-900 text-slate-900 hover:bg-green-600 hover:text-white transition-all duration-300 shadow-lg shadow-slate-900/10"
            >
              💬 Chat on WhatsApp
            </button>
          </div>

          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-white">
            <form onSubmit={handleContactSubmit} className="space-y-5">

              <input
                type="text"
                required
                placeholder="Your Name"
                className={inputStyle}
                value={contactForm.name}
                onChange={(e) =>
                  setContactForm({ ...contactForm, name: e.target.value })
                }
              />

              <input
                type="email"
                required
                placeholder="Your Email"
                className={inputStyle}
                value={contactForm.email}
                onChange={(e) =>
                  setContactForm({ ...contactForm, email: e.target.value })
                }
              />

              <input
                type="tel"
                required
                placeholder="Phone Number"
                className={inputStyle}
                value={contactForm.phone}
                onChange={(e) =>
                  setContactForm({ ...contactForm, phone: e.target.value })
                }
              />

              <textarea
                required
                placeholder="How can we help?"
                rows="4"
                className={`${inputStyle} resize-none`}
                value={contactForm.message}
                onChange={(e) =>
                  setContactForm({ ...contactForm, message: e.target.value })
                }
              ></textarea>

              <button
                type="submit"
                className="w-full bg-red-700 hover:bg-red-800 text-white font-bold py-4 px-6 rounded-xl shadow-xl shadow-red-900/20 transition-all duration-300 text-lg mt-2"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
