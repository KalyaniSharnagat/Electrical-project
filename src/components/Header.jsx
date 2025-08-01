import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, Menu, X, Sparkles } from 'lucide-react';

const Header = ({ loggedIn, onLogout }) => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => {
    return location.pathname === path;
  };

  // Professional Premium Logo
  const ProfessionalLogo = () => (
    <div className="flex items-center space-x-2 sm:space-x-4 group">
      {/* Premium Electrical Symbol */}
      <div className="relative">
        <div className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 p-2 sm:p-3 lg:p-4 rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl group-hover:shadow-yellow-400/50 transition-all duration-500 group-hover:scale-110 relative overflow-hidden">
          <svg 
            viewBox="0 0 24 24" 
            className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-blue-900 relative z-10"
            fill="currentColor"
          >
            <path d="M13 2L3 14h6l-2 8 10-12h-6l2-10z"/>
          </svg>
          
          {/* Animated Sparkles */}
          <div className="absolute top-0.5 right-0.5 sm:top-1 sm:right-1">
            <Sparkles className="w-2 h-2 sm:w-3 sm:h-3 text-white animate-pulse" />
          </div>
          <div className="absolute bottom-0.5 left-0.5 sm:bottom-1 sm:left-1">
            <Sparkles className="w-1.5 h-1.5 sm:w-2 sm:h-2 text-white animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>
  
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        </div>
        
        <div className="absolute -inset-1 sm:-inset-2 bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400 rounded-xl sm:rounded-2xl opacity-30 blur-lg animate-pulse"></div>
      </div>
      
      {/* Professional Company Name */}
      <div className="relative">
        <h4 className="text-lg sm:text-xl lg:text-3xl font-black bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 bg-clip-text text-transparent group-hover:from-blue-800 group-hover:via-blue-700 group-hover:to-blue-800 transition-all duration-500">
          Shree Gajanan Mauli
        </h4>
        <p className="text-xs sm:text-sm font-bold text-gray-600 tracking-wider">
          Electricals
        </p>
        
        {/* Underline Animation */}
        <div className="absolute -bottom-0.5 sm:-bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-orange-500 group-hover:w-full transition-all duration-500"></div>
      </div>
    </div>
  );



  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-xl shadow-2xl border-b border-gray-100' 
        : 'bg-white/90 backdrop-blur-lg'
    }`}>
      {/* Premium Top Bar */}
      <div className="hidden sm:block bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white py-2 sm:py-3 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer"></div>
        
        <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm relative z-10 space-y-2 sm:space-y-0">
          <div className="flex flex-row items-center space-x-4">
            <div className="flex flex-row items-center space-x-2 whitespace-nowrap">
              <div className="bg-yellow-400/20 p-1 rounded-full group-hover:bg-yellow-400/30 transition-colors duration-300 flex-shrink-0 header-contact-icon">
                <Phone size={16} className="sm:w-3.5 sm:h-3.5 animate-pulse" />
              </div>
              <a href="tel:+919876543210" className="font-semibold text-xs sm:text-sm whitespace-nowrap">
                +91 77966050614
              </a>
            </div>
            <div className="flex flex-row items-center space-x-2 whitespace-nowrap">
              <div className="bg-yellow-400/20 p-1 rounded-full group-hover:bg-yellow-400/30 transition-colors duration-300 flex-shrink-0 header-contact-icon">
                <Mail size={16} className="sm:w-3.5 sm:h-3.5" />
              </div>
              <a href="mailto:info@shreegajananelectrician.com" className="font-semibold text-xs sm:text-sm whitespace-nowrap">
                info@shreegajananelectrical.com
              </a>
            </div>
          </div>
          <div className="text-xs sm:text-sm font-bold flex items-center space-x-2 mt-1 xs:mt-0">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="hidden sm:inline">Available 24/7 | Emergency Services</span>
            <span className="sm:hidden">24/7 Emergency</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="container mx-auto px-4 py-3 sm:py-6 relative z-20">
        <div className="flex items-center justify-between">
       
          <Link to="/" className="transition-all duration-500 hover:scale-105">
            <ProfessionalLogo />
          </Link>

          {/* Desktop Navigation - Right Side */}
          <div className="hidden lg:flex items-center space-x-8 xl:space-x-12">
            {[
              { path: '/', label: 'Home' },
              { path: '/about', label: 'About' },
              { path: '/services', label: 'Services' },
              { path: '/work', label: 'Work' },
              { path: '/contact', label: 'Contact' }
            ].map((item, index) => (
              <Link 
                key={item.path}
                to={item.path} 
                className={`relative group hover:scale-105 font-bold text-base xl:text-lg focus:outline-none focus:ring-0 ${
                  isActive(item.path) 
                    ? 'text-blue-600' 
                    : 'text-gray-700 hover:text-blue-600'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <span>{item.label}</span>
                
                {/* Active Indicator */}
                {isActive(item.path) && (
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 rounded-full animate-slideIn"></div>
                )}
                
                {/* Hover Effect */}
                <div className="absolute -bottom-2 left-0 w-0 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full group-hover:w-full transition-all duration-300"></div>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 sm:p-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-110 shadow-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} className="sm:w-6 sm:h-6" /> : <Menu size={20} className="sm:w-6 sm:h-6" />}
          </button>
        </div>

        {/* Clean Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 sm:mt-6 p-4 sm:p-6 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl border border-gray-100 animate-slideDown">
            <div className="flex flex-col space-y-4 sm:space-y-6">
              {[
                { path: '/', label: 'Home' },
                { path: '/about', label: 'About' },
                { path: '/services', label: 'Services' },
                { path: '/work', label: 'Work' },
                { path: '/contact', label: 'Contact' }
              ].map((item) => (
                <Link 
                  key={item.path}
                  to={item.path} 
                  className={`p-3 rounded-xl transition-all duration-300 font-bold text-base sm:text-lg text-center ${
                    isActive(item.path) 
                      ? 'text-blue-600' 
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                  onClick={() => { setIsMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                >
                  {item.label}
                </Link>
              ))}
              
              <Link 
                to="/contact"
                className="bg-gradient-to-r from-yellow-500 to-orange-500 text-blue-900 px-4 sm:px-6 py-3 rounded-xl font-black text-center hover:from-yellow-400 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 shadow-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get Quote
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;