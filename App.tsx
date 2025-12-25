
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { SERVICES, TESTIMONIALS, FAQS } from './constants';
import { getEstimate } from './geminiService';
import { Service, QuoteRequest } from './types';

// Helper Components
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-blue-700">Skywing</span>
              <span className="text-xl font-medium text-slate-600 hidden sm:block">Cargo Packers</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-slate-700 hover:text-blue-700 font-medium">Home</Link>
            <a href="#services" className="text-slate-700 hover:text-blue-700 font-medium">Services</a>
            <a href="#about" className="text-slate-700 hover:text-blue-700 font-medium">About Us</a>
            <Link to="/contact" className="bg-blue-700 text-white px-6 py-2 rounded-full hover:bg-blue-800 transition shadow-lg">Get Quote</Link>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-700 p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path></svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t p-4 space-y-4 shadow-xl">
          <Link to="/" onClick={() => setIsOpen(false)} className="block text-lg font-medium">Home</Link>
          <a href="#services" onClick={() => setIsOpen(false)} className="block text-lg font-medium">Services</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="block text-lg font-medium">About Us</a>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="block bg-blue-700 text-white text-center py-3 rounded-lg font-bold">Get a Quote</Link>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
      <div>
        <h3 className="text-white text-xl font-bold mb-6">Skywing Cargo</h3>
        <p className="text-sm leading-relaxed">
          The leading Packers and Movers in Hyderabad. We provide high-quality shifting services with care and precision since 2010.
        </p>
      </div>
      <div>
        <h4 className="text-white font-bold mb-6">Quick Links</h4>
        <ul className="space-y-3 text-sm">
          <li><Link to="/" className="hover:text-blue-400">Home</Link></li>
          <li><a href="#about" className="hover:text-blue-400">About Us</a></li>
          <li><a href="#services" className="hover:text-blue-400">Our Services</a></li>
          <li><Link to="/contact" className="hover:text-blue-400">Contact Us</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-bold mb-6">Services</h4>
        <ul className="space-y-3 text-sm">
          <li>Household Shifting</li>
          <li>Office Relocation</li>
          <li>Car/Bike Transport</li>
          <li>Warehousing</li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-bold mb-6">Contact Us</h4>
        <ul className="space-y-3 text-sm">
          <li className="flex items-center space-x-2">
            <span>📍</span>
            <span>Plot 45, Kavuri Hills, Hyderabad, Telangana 500033</span>
          </li>
          <li className="flex items-center space-x-2">
            <span>📞</span>
            <span>+91 98765 43210</span>
          </li>
          <li className="flex items-center space-x-2">
            <span>✉️</span>
            <span>info@skywingcargopackers.in</span>
          </li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-xs">
      &copy; {new Date().getFullYear()} Skywing Cargo Packers & Movers. All Rights Reserved.
    </div>
  </footer>
);

const Home = () => {
  const [quoteDetails, setQuoteDetails] = useState("");
  const [aiEstimate, setAiEstimate] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEstimate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteDetails) return;
    setLoading(true);
    const result = await getEstimate(quoteDetails);
    setAiEstimate(result);
    setLoading(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/seed/relocation/1920/1080" 
            className="w-full h-full object-cover brightness-[0.4]" 
            alt="Hero Background"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
            Trusted Packers and Movers <span className="text-blue-400">in Hyderabad</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 text-slate-200">
            Professional, Safe & Hassle-free Relocation Services across India. 100% Damage-free guarantee with premium packing.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-full font-bold text-lg shadow-2xl transition-all">
              Book Your Shift
            </Link>
            <a href="#services" className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white px-10 py-4 rounded-full font-bold text-lg transition-all">
              View Services
            </a>
          </div>
        </div>
      </section>

      {/* AI Quote Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-blue-100">
            <h2 className="text-3xl font-bold text-slate-800 mb-4 flex items-center">
              <span className="mr-3 text-4xl">🤖</span> AI Quick Estimate
            </h2>
            <p className="text-slate-600 mb-6">Describe your shifting needs (e.g., "Moving 2BHK from Banjara Hills to Gachibowli with 1 car") and get an instant AI estimate!</p>
            <form onSubmit={handleEstimate} className="space-y-4">
              <textarea 
                className="w-full p-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none h-32 resize-none"
                placeholder="Tell us what you need to move..."
                value={quoteDetails}
                onChange={(e) => setQuoteDetails(e.target.value)}
              />
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition disabled:opacity-50"
              >
                {loading ? "Calculating..." : "Get Instant Estimate"}
              </button>
            </form>
            {aiEstimate && (
              <div className="mt-8 p-6 bg-blue-50 rounded-2xl border border-blue-100 animate-fade-in">
                <h3 className="font-bold text-blue-800 mb-2">AI Estimated Response:</h3>
                <div className="text-slate-700 whitespace-pre-line leading-relaxed italic">
                  {aiEstimate}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Our Premium Services</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">We provide end-to-end relocation solutions tailored to your specific needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((s) => (
              <div key={s.id} className="group bg-slate-50 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="h-48 overflow-hidden">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                </div>
                <div className="p-8">
                  <div className="text-4xl mb-4">{s.icon}</div>
                  <h3 className="text-xl font-bold mb-3 text-slate-800">{s.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">How We Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Survey", desc: "Our expert visits your home for inventory and planning." },
              { step: "02", title: "Packing", desc: "Multilayer high-quality packing of all your items." },
              { step: "03", title: "Moving", desc: "Safe transit in closed containers and GPS tracked vehicles." },
              { step: "04", title: "Settling", desc: "Unpacking and rearranging items at your new home." }
            ].map((item, idx) => (
              <div key={idx} className="relative text-center">
                <div className="text-5xl font-black text-blue-600/30 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
                {idx < 3 && <div className="hidden lg:block absolute top-10 -right-4 text-blue-600 text-4xl">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">Leading Packers & Movers <br/><span className="text-blue-700">In Hyderabad</span></h2>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>Skywing Cargo Packers and Movers in Hyderabad is a household name for quality and reliability. We have been serving the city with excellence for over a decade.</p>
              <p>Whether it's a small local shift within Kukatpally or a long-distance move to Bangalore, we handle every assignment with the same level of professionalism and care.</p>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>Licensed and Certified Agency</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>24/7 Customer Support</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>Modern Fleet of Closed Containers</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="relative">
            <img src="https://picsum.photos/seed/team/800/800" className="rounded-[3rem] shadow-2xl" alt="About Us" />
            <div className="absolute -bottom-10 -left-10 bg-blue-700 text-white p-10 rounded-3xl shadow-2xl">
              <div className="text-4xl font-bold">12+</div>
              <div className="text-sm">Years of Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <details key={idx} className="group bg-white rounded-2xl shadow-sm border border-slate-200">
                <summary className="flex justify-between items-center p-6 cursor-pointer list-none font-semibold text-slate-800">
                  {faq.question}
                  <span className="text-blue-600 transform group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(t.rating)].map((_, i) => <span key={i}>★</span>)}
                </div>
                <p className="text-slate-700 italic mb-6">"{t.text}"</p>
                <div>
                  <div className="font-bold text-slate-900">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState<QuoteRequest>({
    name: '',
    phone: '',
    email: '',
    origin: '',
    destination: '',
    shiftingType: 'Household',
    shiftingDate: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to an Express backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center bg-white p-12 rounded-[3rem] shadow-2xl border border-blue-100">
          <div className="text-6xl mb-6">✅</div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Thank You!</h2>
          <p className="text-slate-600 mb-8">Your request has been received. Our moving specialist will call you shortly with a free quote.</p>
          <Link to="/" className="inline-block bg-blue-700 text-white px-8 py-3 rounded-full font-bold">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="bg-white p-10 rounded-[3rem] shadow-xl">
          <h2 className="text-3xl font-bold mb-8">Get Your Free Quote</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">Full Name</label>
              <input 
                required
                type="text" 
                className="w-full p-4 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Phone Number</label>
              <input 
                required
                type="tel" 
                className="w-full p-4 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Email Address</label>
              <input 
                required
                type="email" 
                className="w-full p-4 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Current Location</label>
              <input 
                required
                type="text" 
                placeholder="e.g. Hyderabad, Gachibowli"
                className="w-full p-4 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
                value={formData.origin}
                onChange={(e) => setFormData({...formData, origin: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Destination Location</label>
              <input 
                required
                type="text" 
                placeholder="e.g. Bangalore, Whitefield"
                className="w-full p-4 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
                value={formData.destination}
                onChange={(e) => setFormData({...formData, destination: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Shifting Type</label>
              <select 
                className="w-full p-4 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.shiftingType}
                onChange={(e) => setFormData({...formData, shiftingType: e.target.value})}
              >
                <option>Household</option>
                <option>Office</option>
                <option>Car/Bike</option>
                <option>Storage</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Tentative Date</label>
              <input 
                required
                type="date" 
                className="w-full p-4 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
                value={formData.shiftingDate}
                onChange={(e) => setFormData({...formData, shiftingDate: e.target.value})}
              />
            </div>
            <div className="md:col-span-2 mt-4">
              <button className="w-full bg-blue-700 text-white py-5 rounded-xl font-bold text-lg hover:bg-blue-800 transition shadow-lg">
                Submit Request
              </button>
            </div>
          </form>
        </div>
        <div className="lg:sticky lg:top-32 space-y-8">
          <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-xl">
            <h3 className="text-2xl font-bold mb-6">Reach Out Directly</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <span className="text-3xl">🏢</span>
                <div>
                  <div className="font-bold">Head Office</div>
                  <p className="text-slate-400 text-sm">Plot 45, Kavuri Hills Phase 1, Jubilee Hills Road No 36, Hyderabad, TS 500033</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <span className="text-3xl">📞</span>
                <div>
                  <div className="font-bold">24/7 Helpline</div>
                  <p className="text-slate-400 text-sm">+91 98765 43210 <br/> +91 98765 01234</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <span className="text-3xl">✉️</span>
                <div>
                  <div className="font-bold">Email</div>
                  <p className="text-slate-400 text-sm">info@skywingcargopackers.in <br/> sales@skywingcargo.com</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-blue-600 text-white p-10 rounded-[3rem] shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4">Why Choose Us?</h3>
              <ul className="space-y-4 text-blue-100">
                <li className="flex items-center space-x-2"><span>★</span> <span>IBA Approved Carrier</span></li>
                <li className="flex items-center space-x-2"><span>★</span> <span>12+ Years Experience</span></li>
                <li className="flex items-center space-x-2"><span>★</span> <span>Zero Damage Assurance</span></li>
                <li className="flex items-center space-x-2"><span>★</span> <span>Best Price Guaranteed</span></li>
              </ul>
            </div>
            <div className="absolute -right-10 -bottom-10 text-9xl text-white/10 font-bold">SKY</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        {/* Sticky Call Button for Mobile */}
        <a 
          href="tel:+919876543210" 
          className="md:hidden fixed bottom-6 right-6 bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl z-50 animate-bounce"
        >
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z" /></svg>
        </a>
      </div>
    </HashRouter>
  );
};

export default App;
