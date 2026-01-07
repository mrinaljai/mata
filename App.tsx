
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Menu, X, Phone, Mail, MapPin, 
  ChevronRight, Facebook, Twitter, Instagram, Linkedin,
  ArrowUp, Download, CheckCircle, TrendingUp, Settings as SettingsIcon
} from 'lucide-react';

import Home from './pages/Home';
import About from './pages/About';
import Membership from './pages/Membership';
import Downloads from './pages/Downloads';
import Progress from './pages/Progress';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About MATA', path: '/about' },
    { name: 'Membership', path: '/membership' },
    { name: 'Progress', path: '/progress' },
    { name: 'Downloads', path: '/downloads' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-white text-gray-800 sticky top-0 z-50 shadow-md border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center font-bold text-white shadow-lg border-2 border-orange-500">
                <SettingsIcon size={24} className="animate-spin-slow" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tight text-orange-600 leading-none">MATA</span>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Est. 2025 • Jaipur</span>
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm font-bold transition-colors hover:text-orange-600 ${
                  location.pathname === link.path ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/membership"
              className="bg-orange-600 text-white px-6 py-2 rounded-md font-bold text-sm hover:bg-orange-700 transition-all shadow-md"
            >
              JOIN NOW
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-orange-600">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-orange-100 pb-4 shadow-xl">
          <div className="px-4 pt-2 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-bold text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/membership"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-orange-600 text-white px-6 py-4 rounded-lg font-bold mt-4"
            >
              JOIN AS MEMBER
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 text-gray-800 pt-16 pb-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center font-bold text-white text-lg">M</div>
              <span className="font-bold text-xl tracking-tight text-orange-600">MATA</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Macheda Atish Traders Association (MATA) - Building a Stronger Future Together. Rajasthan's premier construction hub.
            </p>
            <div className="flex space-x-4">
              <Facebook className="text-gray-400 hover:text-orange-600 cursor-pointer transition-colors" size={20} />
              <Twitter className="text-gray-400 hover:text-orange-600 cursor-pointer transition-colors" size={20} />
              <Instagram className="text-gray-400 hover:text-orange-600 cursor-pointer transition-colors" size={20} />
              <Linkedin className="text-gray-400 hover:text-orange-600 cursor-pointer transition-colors" size={20} />
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-gray-900 border-b-2 border-orange-500 w-fit">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link to="/about" className="hover:text-orange-600 transition-colors">History & Vision</Link></li>
              <li><Link to="/membership" className="hover:text-orange-600 transition-colors">Membership Benefits</Link></li>
              <li><Link to="/progress" className="hover:text-orange-600 transition-colors">Project Progress</Link></li>
              <li><Link to="/downloads" className="hover:text-orange-600 transition-colors">Important Documents</Link></li>
              <li><Link to="/contact" className="hover:text-orange-600 transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-gray-900 border-b-2 border-orange-500 w-fit">Contact Info</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-start space-x-3">
                <MapPin className="text-orange-600 shrink-0" size={18} />
                <span>Sector 12, Macheda Atish Market, Jaipur, Rajasthan 302013</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-orange-600 shrink-0" size={18} />
                <span>+91 141 2345678</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-orange-600 shrink-0" size={18} />
                <span>contact@mata-market.org</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-gray-900 border-b-2 border-orange-500 w-fit">Newsletter</h4>
            <p className="text-sm text-gray-600 mb-4">Stay updated with the latest progress.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-white border border-gray-300 px-4 py-2 rounded-l-md w-full focus:ring-1 focus:ring-orange-500 outline-none text-sm"
              />
              <button className="bg-orange-600 text-white px-4 py-2 rounded-r-md font-bold hover:bg-orange-700 transition-colors">
                GO
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© 2025 Macheda Atish Traders Association. Building a Stronger Future Together.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span className="hover:text-orange-600 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-orange-600 cursor-pointer">Terms of Service</span>
            <Link to="/admin" className="hover:text-orange-600 cursor-pointer">Admin Access</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ScrollToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  
  useEffect(() => {
    const toggleVisible = () => {
      if (window.pageYOffset > 300) setVisible(true);
      else setVisible(false);
    };
    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button 
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 bg-orange-600 text-white p-3 rounded-full shadow-lg transition-opacity duration-300 z-50 ${visible ? 'opacity-100' : 'opacity-0'}`}
    >
      <ArrowUp size={24} />
    </button>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/downloads" element={<Downloads />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </Router>
  );
};

export default App;
