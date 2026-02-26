import { useState } from 'react';
import Container from '../components/layout/Container';
import Button from '../components/ui/Button';

const Contact = () => {
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('success');
    e.target.reset();
    setTimeout(() => setStatus(null), 5000); // Clear message after 5 seconds
  };

  const inputStyle = "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none transition-all";

  return (
    <div className="bg-gray-50 min-h-screen py-16 pt-25">
      <Container>
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Get in Touch</h1>
          <p className="text-lg text-gray-600">
            Whether you're a buyer looking for a specific car, or a dealer wanting to join our platform, our team is here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
          
          {/* Left Column: Contact Info */}
          <div className="p-10 lg:p-14 bg-gray-900 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <p className="text-gray-400 mb-10">Fill out the form and our team will get back to you within 24 hours.</p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center text-blue-400 text-xl">📞</div>
                  <div>
                    <p className="text-sm text-gray-400">Phone Support</p>
                    <p className="font-semibold text-lg">1-800-CAR-MRKT</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center text-blue-400 text-xl">✉️</div>
                  <div>
                    <p className="text-sm text-gray-400">Email Address</p>
                    <p className="font-semibold text-lg">support@carmarket.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center text-blue-400 text-xl">🏢</div>
                  <div>
                    <p className="text-sm text-gray-400">Headquarters</p>
                    <p className="font-semibold text-lg">123 Auto Boulevard, Tech City</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-600 transition">🌐</div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-600 transition">📷</div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-600 transition">💼</div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="p-10 lg:p-14">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Send us a message</h3>
            
            {status === 'success' && (
              <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-8 font-medium border border-green-200 flex items-center gap-3">
                <span>✅</span> Message sent successfully! We will be in touch shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                  <input type="text" required className={inputStyle} placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                  <input type="text" required className={inputStyle} placeholder="Doe" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input type="email" required className={inputStyle} placeholder="john@example.com" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                <select className={inputStyle} required>
                  <option value="">Select a topic</option>
                  <option value="buy">I want to buy a car</option>
                  <option value="dealer">I am a dealer wanting to join</option>
                  <option value="support">Technical Support</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                <textarea 
                  required 
                  rows="5" 
                  className={`${inputStyle} resize-none`} 
                  placeholder="How can we help you today?"
                ></textarea>
              </div>

              <Button type="submit" variant="primary" className="w-full">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Contact;