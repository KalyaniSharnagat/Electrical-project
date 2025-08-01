import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Sparkles,
  Heart,
  Home,
  Users,
  Zap,
  Briefcase,
} from "lucide-react";

const Footer = () => {
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigation = (path) => {
    navigate(path);
    setTimeout(scrollToTop, 100);
  };

  const UltraPremiumLogo = () => (
    <div className="flex items-center space-x-4 group">
      <div className="relative">
        <div className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 p-4 rounded-2xl shadow-2xl group-hover:shadow-yellow-400/50 transition-all duration-500 group-hover:scale-110 relative overflow-hidden">
          <svg
            viewBox="0 0 24 24"
            className="w-10 h-10 text-blue-900 relative z-10"
            fill="currentColor"
          >
            <path d="M13 2L3 14h6l-2 8 10-12h-6l2-10z" />
          </svg>
          <div className="absolute top-1 right-1">
            <Sparkles className="w-3 h-3 text-white animate-pulse" />
          </div>
          <div className="absolute bottom-1 left-1">
            <Sparkles
              className="w-2 h-2 text-white animate-pulse"
              style={{ animationDelay: "0.5s" }}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        </div>
        <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400 rounded-2xl opacity-30 blur-lg animate-pulse"></div>
      </div>
      <div>
        <h3 className="text-xl font-black text-white">Shree Gajanan</h3>
        <p className="text-xs font-bold text-gray-300 tracking-wider">
          ⚡ Premium Electricals Services ⚡
        </p>
      </div>
    </div>
  );

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400/10 rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-blue-400/10 rounded-full animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-orange-400/10 rounded-full animate-pulse"></div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-12 mb-12">
          
          {/* Company Info & Social Links */}
          <div className="lg:col-span-1 xl:col-span-1 space-y-6">
            <UltraPremiumLogo />
            <p className="text-gray-300 text-sm leading-relaxed">
              Nagpur's premier electrical service provider with over 15 years of
              excellence. Your trusted partner for all electrical needs with
              guaranteed satisfaction and premium quality.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {[
                {
                  icon: <Facebook size={20} />,
                  color: "hover:text-blue-400",
                  link: "https://facebook.com/yourprofile",
                },
                {
                  icon: <Twitter size={20} />,
                  color: "hover:text-sky-400",
                  link: "https://twitter.com/yourprofile",
                },
                {
                  icon: <Instagram size={20} />,
                  color: "hover:text-pink-400",
                  link: "https://instagram.com/yourprofile",
                },
                {
                  icon: <Linkedin size={20} />,
                  color: "hover:text-blue-500",
                  link: "https://linkedin.com/in/yourprofile",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bg-gray-800 p-3 rounded-xl ${social.color} transition-all duration-300 transform hover:scale-110 hover:shadow-lg group`}
                >
                  <div className="group-hover:animate-bounce">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <div>
              <h4 className="font-bold text-lg text-yellow-400 mb-4 flex items-center space-x-2">
                <span>🔗</span>
                <span>Quick Links</span>
              </h4>
              <ul className="space-y-3">
                {[
                  { name: "Home", icon: <Home size={16} />, path: "/" },
                  { name: "About Us", icon: <Users size={16} />, path: "/about" },
                  { name: "Services", icon: <Zap size={16} />, path: "/services" },
                  { name: "Work", icon: <Briefcase size={16} />, path: "/work" },
                  { name: "Contact", icon: <Phone size={16} />, path: "/contact" },
                ].map((link, index) => (
                  <li key={link.name}>
                    <button
                      onClick={() => handleNavigation(link.path)}
                      className="flex items-center space-x-3 text-gray-300 hover:text-yellow-400 transition-all duration-300 hover:translate-x-2 group w-full text-left py-1"
                    >
                      <span className="group-hover:animate-bounce">
                        {link.icon}
                      </span>
                      <span className="font-medium text-sm">{link.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Our Services */}
          <div className="space-y-6">
            <div>
              <h4 className="font-bold text-lg text-yellow-400 mb-4 flex items-center space-x-2">
                <span>⚡</span>
                <span>Our Services</span>
              </h4>
              <ul className="space-y-3">
                {[
                  "Residential Wiring",
                  "Commercial Electrical",
                  "Emergency Repairs",
                  "Panel Upgrades",
                  "Smart Home Setup",
                  "Electrical Maintenance",
                  "Safety Inspections",
                  "Energy Audits"
                ].map((service, index) => (
                  <li
                    key={service}
                    className="flex items-center space-x-3 text-gray-300 hover:text-yellow-400 transition-colors duration-300 group py-1"
                  >
                    <div className="w-2 h-2 bg-yellow-400 rounded-full group-hover:animate-pulse flex-shrink-0"></div>
                    <span className="font-medium text-sm">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h4 className="font-bold text-lg text-yellow-400 mb-4 flex items-center space-x-2">
                <span>📞</span>
                <span>Contact Info</span>
              </h4>
              <div className="space-y-4">
                {[
                  {
                    icon: <Phone size={18} className="text-yellow-400" />,
                    main: "+91 77966050614",
                    sub: "Available 24/7 for emergencies",
                    bg: "bg-green-500/20",
                  },
                  {
                    icon: <Mail size={18} className="text-yellow-400" />,
                    main: <a href="mailto:info@shreegajananelectrical.com" className="break-all hover:text-yellow-400 transition-colors">info@shreegajananelectrical.com</a>,
                    sub: "We'll respond within 24 hours",
                    bg: "bg-blue-500/20",
                  },
                  {
                    icon: <MapPin size={18} className="text-yellow-400" />,
                    main: "Nagpur, Maharashtra",
                    sub: "Serving all of Nagpur and suburbs",
                    bg: "bg-purple-500/20",
                  },
                  {
                    icon: <Clock size={18} className="text-yellow-400" />,
                    main: "24/7 Emergency Service",
                    sub: "Round the clock support",
                    bg: "bg-orange-500/20",
                  },
                ].map((contact, index) => (
                  <div
                    key={index}
                    className={`flex items-start space-x-3 p-3 rounded-xl ${contact.bg} hover:bg-white/10 transition-all duration-300 group`}
                  >
                    <div className="group-hover:animate-bounce flex-shrink-0 mt-0.5">
                      {contact.icon}
                    </div>
                    <div className="flex flex-col">
                      <p className="text-white font-semibold text-sm">
                        {contact.main}
                      </p>
                      <p className="text-xs text-gray-300 mt-1">{contact.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Map Section - Full Width */}
        {/* <div className="mb-12">
          <div className="text-center mb-6">
            <h4 className="font-bold text-lg text-yellow-400 flex items-center justify-center space-x-2">
              <span>📍</span>
              <span>Our Location</span>
            </h4>
            <p className="text-gray-300 text-sm mt-2">Visit us or get directions to our office</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-yellow-400/30">
            <iframe
              title="Nagpur Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.760964024052!2d79.0881540750426!3d21.12362008055559!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c07b7e7e6e6b%3A0x7e4b7e7e7e7e7e7e!2sNagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div> */}

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <p className="text-gray-400 text-sm flex items-center space-x-2 text-center lg:text-left">
              <span>
                &copy; Copyright{" "}
                <a
                  href="https://rsinfotechsys.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 hover:text-yellow-300 transition-colors"
                >
                  RIGHT SERVE INFOTECH SYSTEMS PVT. LTD.
                </a>{" "}
                {new Date().getFullYear()}
              </span>
            </p>
            <p className="text-gray-400 text-sm flex items-center space-x-2">
              <span>Designed By</span>
              <Heart className="text-red-500 animate-pulse" size={16} />
              <span>Right Serve Infotech System</span>
              <Sparkles className="text-yellow-400 animate-pulse" size={16} />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
