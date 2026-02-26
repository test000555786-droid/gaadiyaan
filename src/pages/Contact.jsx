import { useState } from 'react';
import Container from '../components/layout/Container';

const Contact = () => {
  // --- FORM STATE ---
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // IMPORTANT: Replace this with your actual WhatsApp number (include country code, no + or spaces)
  // Example for India: "919876543210"
  const WHATSAPP_NUMBER = "1234567890"; 

  // --- HANDLER 1: Chat on WhatsApp Button ---
  const handleDirectChat = () => {
    const message = "Hi Gaadiyaan team! I have a general inquiry.";
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  // --- HANDLER 2: Send Message Form Submit ---
  const handleFormSubmit = (e) => {
    e.preventDefault(); // Prevents page reload
    
    // Format the form data into a neat WhatsApp message
    const message = `*New Contact Form Submission!*\n\n👤 *Name:* ${formData.name}\n✉️ *Email:* ${formData.email}\n📞 *Phone:* ${formData.phone}\n\n💬 *Message:*\n${formData.message}`;
    
    // Open WhatsApp with the pre-filled message
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');

    // Clear the form after sending
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const inputStyle = "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-red-800 outline-none transition-all font-medium text-slate-900";

  return (
    <div className="bg-g-bg min-h-screen pt-32 pb-20">
      <Container>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* LEFT COLUMN: TEXT & CONTACT INFO */}
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
              Get in Touch
            </h1>
            <p className="text-lg text-gray-600 mb-10 font-medium leading-relaxed max-w-md">
              Have questions about a vehicle, need help financing, or want to register as a dealer? Our team is ready to assist you.
            </p>

            <div className="flex items-center gap-4 mb-10 bg-white p-4 rounded-2xl w-max shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-red-50 text-red-800 rounded-xl flex items-center justify-center text-xl shadow-sm border border-red-100">
                📞
              </div>
              <div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Dealer Support</p>
                <p className="text-lg font-black text-slate-900">1-800-GAADIYAAN</p>
              </div>
            </div>

            {/* FIXED: Added type="button" so it doesn't act like a form submit */}
            <button 
              type="button"
              onClick={handleDirectChat}
              className="flex items-center gap-3 px-8 py-4 rounded-2xl font-bold border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-white transition-all duration-300 shadow-lg shadow-red-900/10"
            >
              <span className="text-xl">💬</span>
              Chat on WhatsApp
            </button>
          </div>

          {/* RIGHT COLUMN: CONTACT FORM */}
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-white">
            <form onSubmit={handleFormSubmit} className="space-y-5">
              
              <div>
                <input 
                  type="text" 
                  required 
                  placeholder="Your Name" 
                  className={inputStyle}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div>
                <input 
                  type="email" 
                  required 
                  placeholder="Your Email" 
                  className={inputStyle}
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div>
                <input 
                  type="tel" 
                  required 
                  placeholder="Phone Number" 
                  className={inputStyle}
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>

              <div>
                <textarea 
                  required 
                  placeholder="How can we help?" 
                  rows="4" 
                  className={`${inputStyle} resize-none`}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              {/* FIXED: Using bg-red-700 to guarantee visibility on load! */}
              <button 
                type="submit" 
                className="w-full bg-red-700 hover:bg-red-800 text-white font-bold py-4 px-6 rounded-xl shadow-xl shadow-red-900/20 transition-all duration-300 text-lg mt-2"
              >
                Send Message
              </button>
              
            </form>
          </div>

        </div>
      </Container>
    </div>
  );
};

export default Contact;