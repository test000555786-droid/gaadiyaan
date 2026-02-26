import { useState } from "react";
import { Link } from "react-router-dom";
import { useCarContext } from "../context/CarContext";
import Hero from "../components/home/Hero";
import CarSlider from "../components/home/CarSlider";
import CarCard from "../components/ui/CarCard";
import Button from "../components/ui/Button";

const Home = () => {
  const { cars, featuredCars, mostSearchedCars } = useCarContext();

  // Sorting State
  const [sort, setSort] = useState("newest");

  // Sorting Logic
  const sortedCars = [...cars].sort((a, b) => {
    if (sort === "price-low") return a.price - b.price;
    if (sort === "price-high") return b.price - a.price;
    return b.year - a.year; // newest default
  });

  // ONLY first 6 cars for landing preview
  const previewCars = sortedCars.slice(0, 6);

  // Contact Form State
  const [contactStatus, setContactStatus] = useState(null);
  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactStatus("success");
    e.target.reset();
    setTimeout(() => setContactStatus(null), 5000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Hero />

      <CarSlider
        title="Featured Cars"
        cars={featuredCars}
        viewAllLink="/featured"
      />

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

        {/* View All Button */}
        <div className="mt-14 flex justify-center">
  <Link to="/all-cars">
    <Button
      variant="outline"
      className="px-8 py-3 rounded-2xl font-semibold border-2 border-red-800 text-red-800 hover:bg-red-800 hover:text-white transition-all duration-300"
    >
      Explore All Vehicles
      <span className="ml-2 transition-transform inline-block group-hover:translate-x-1">
        &rarr;
      </span>
    </Button>
  </Link>
</div>
      </section>

      <CarSlider
        title="Most Searched Cars"
        cars={mostSearchedCars}
        viewAllLink="/most-searched"
      />

      {/* Reviews Section */}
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

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Have questions about a vehicle or need help financing? Our team is
              ready to assist you.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-center gap-4 text-gray-700">
                <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                  📞
                </div>
                <div>
                  <p className="font-bold">Dealer Support</p>
                  <p>1-800-CAR-MRKT</p>
                </div>
              </div>
            </div>

            <Button variant="outline" className="flex items-center gap-2">
              <span className="text-green-500 text-xl">💬</span> Chat on
              WhatsApp
            </Button>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            {contactStatus === "success" && (
              <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-6 font-medium text-center">
                Message sent successfully! We'll be in touch soon.
              </div>
            )}
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none"
              />
              <input
                type="email"
                placeholder="Your Email"
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none"
              />
              <textarea
                placeholder="How can we help?"
                required
                rows="4"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none resize-none"
              ></textarea>
              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;