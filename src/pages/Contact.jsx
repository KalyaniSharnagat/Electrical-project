import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Zap, ArrowRight } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen pt-20 bg-white">
      {/* Hero Section - Increased Height */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-32 min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1920")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}> 
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold mb-6 sm:mb-8">Contact Us</h1>
            <p className="text-lg sm:text-2xl md:text-3xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
              Get in touch with us for all your electrical needs. We're here to help you 24/7.
            </p>
          </div>
        </div>
      </section>
      {/* Contact Information */}
      <section className="py-10 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 md:px-8">
          <div className="flex flex-col lg:flex-row gap-6 md:gap-10 lg:gap-16">
            {/* Contact Form */}
            <div className="flex-1 animate-fadeInLeft bg-gradient-to-br from-blue-50 to-white p-3 sm:p-6 md:p-10 pt-4 sm:pt-8 rounded-2xl shadow-xl border border-blue-100 flex flex-col justify-center">
              <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-8">Get Free Quote</h2>
              <p className="text-sm sm:text-lg text-blue-700 mb-2 sm:mb-4 font-semibold">We're excited to help you with your electrical needs!</p>
              <ul className="mb-3 sm:mb-8 pl-5 list-disc text-gray-700 text-xs sm:text-base space-y-2">
                <li>Quick response and expert advice</li>
                <li>Transparent, no-obligation pricing</li>
                <li>Custom solutions for homes & businesses</li>
                <li>100% satisfaction guarantee</li>
                <li>Your satisfaction is our top priority </li>
                <li>We provide custom electrical solutions tailored to both homes and businesses.</li>
              </ul>
              <p className="text-sm sm:text-xl text-gray-600 mb-4 sm:mb-10 leading-relaxed">
              Fill out the form below and we'll get back to you within 24 hours with a free quote for your electrical needs. Our team is here to help with anything from residential wiring to commercial installations, and we’re committed to providing fast, reliable service.


              </p>
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
                  <div className="group">
                    <label htmlFor="name" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 group-hover:border-blue-300 text-xs sm:text-base"
                    />
                  </div>
                  <div className="group">
                    <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 group-hover:border-blue-300 text-xs sm:text-base"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
                  <div className="group">
                    <label htmlFor="phone" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 group-hover:border-blue-300 text-xs sm:text-base"
                    />
                  </div>
                  <div className="group">
                    <label htmlFor="service" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                      Service Needed
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 group-hover:border-blue-300 text-xs sm:text-base"
                    >
                      <option value="">Select a service</option>
                      <option value="residential-wiring">Residential Wiring</option>
                      <option value="commercial-electrical">Commercial Electrical</option>
                      <option value="emergency-repairs">Emergency Repairs</option>
                      <option value="panel-upgrades">Panel Upgrades</option>
                      <option value="lighting-installation">Lighting Installation</option>
                      <option value="outlet-installation">Outlet Installation</option>
                      <option value="electrical-inspection">Electrical Inspection</option>
                      <option value="smart-home-setup">Smart Home Setup</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="group">
                  <label htmlFor="message" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 group-hover:border-blue-300 text-xs sm:text-base"
                    placeholder="Please describe your electrical needs..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="mx-auto block sm:ms-38 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2 sm:py-4 px-4 sm:px-8 rounded-lg font-semibold text-sm sm:text-base hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center space-x-2"
                >
                  <Send className="group-hover:translate-x-1 transition-transform" size={20} />
                  <span>Send Message</span>
                </button>
              </form>
              {isSubmitted && (
                <div className="mt-4 sm:mt-6 p-4 sm:p-6 bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-lg flex items-center space-x-3 animate-fadeIn">
                  <CheckCircle className="text-green-600" size={24} />
                  <p className="text-green-700 font-medium text-xs sm:text-base">Thank you! We'll get back to you soon.</p>
                </div>
              )}
            </div>
            {/* Contact Information */}
            <div className="flex-1 animate-fadeInRight bg-gradient-to-br from-white to-blue-50 p-3 sm:p-6 md:p-10 rounded-2xl shadow-xl border border-blue-100 flex flex-col justify-center mt-6 lg:mt-0">
              <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-8">Get In Touch</h2>
              <div className="space-y-3 sm:space-y-8">
                {[
                  {
                    icon: <Phone className="text-blue-600" size={28} />,
                    title: "Phone",
                    main: "+91 7796050614",
                    sub: "Available 24/7 for emergencies",
                    color: "blue"
                  },
                  {
                    icon: <Mail className="text-green-600" size={28} />,
                    title: "Email",
                    main: "info@shreelectrical.com",
                    sub: "We'll respond within 24 hours",
                    color: "green"
                  },
                  {
                    icon: <MapPin className="text-red-600" size={28} />,
                    title: "Service Area",
                    main: "Nagpur, Maharashtra",
                    sub: "Serving all of Nagpur and suburbs",
                    color: "red"
                  },
                  {
                    icon: <Clock className="text-yellow-600" size={28} />,
                    title: "Business Hours",
                    main: "Monday - Saturday: 8:00 AM - 8:00 PM",
                    sub: "Sunday: 9:00 AM - 5:00 PM",
                    extra: "Emergency services available 24/7",
                    color: "yellow"
                  }
                ].map((contact, index) => (
                  <div 
                    key={index}
                    className="group flex items-start space-x-6 p-6 bg-gradient-to-r from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1"
                  >
                    <div className={`bg-${contact.color}-100 p-4 rounded-full group-hover:scale-110 transition-transform duration-300`}>
                      {contact.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2 text-xl group-hover:text-blue-600 transition-colors">{contact.title}</h3>
                      <p className="text-gray-700 font-medium text-lg">{contact.main}</p>
                      <p className="text-sm text-gray-500 mt-1">{contact.sub}</p>
                      {contact.extra && <p className="text-sm text-gray-500">{contact.extra}</p>}
                    </div>
                  </div>
                ))}
              </div>
              {/* Emergency Contact */}
              <div className="mt-4 sm:mt-10 p-3 sm:p-8 bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-2xl shadow-lg animate-pulse">
                <div className="flex items-center mb-2 sm:mb-4">
                  <Zap className="text-red-600 mr-2 sm:mr-3" size={28} />
                  <h3 className="font-bold text-red-900 text-base sm:text-2xl">Emergency Services</h3>
                </div>
                <p className="text-red-700 mb-3 sm:mb-6 text-xs sm:text-lg leading-relaxed">
                  For urgent electrical emergencies, call us immediately. We provide 24/7 emergency services.
                </p>
                <a 
                  href="tel:+919876543210" 
                  className="group bg-gradient-to-r from-red-600 to-red-700 text-white px-4 sm:px-8 py-2 sm:py-4 rounded-lg font-semibold hover:from-red-700 hover:to-red-800 transition-all duration-300 inline-flex items-center space-x-2 transform hover:scale-105 hover:shadow-xl text-xs sm:text-base"
                >
                  <span>Emergency: +91 9876543210</span>
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Service Areas</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We proudly serve customers throughout Nagpur and the surrounding areas.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              "Lokmanya", "Besa", "vathoda", "jaytala", "Wadi", "Ghatkopar", "Sadar",
              "Juhu", "TajBag1", "TajBag", "Rahate Coloni", "New Nagpur", " Nagpur",
              "koradi", "Santa Cruz", "khaparkheda", "Vashi", "New Coloni", "HP Town"
            ].map((area, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-2xl text-center shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fadeInUp"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <p className="font-semibold text-gray-900 text-lg hover:text-blue-600 transition-colors">{area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Find Us</h2>
            <p className="text-xl text-gray-600">We serve all areas across Nagpur</p>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-8 items-center justify-center animate-fadeInUp">
            <div className="bg-gradient-to-r from-blue-100 to-blue-200 rounded-2xl p-10 text-center flex-1 min-w-[300px] max-w-[480px] h-[400px] flex flex-col justify-center">
              {/* <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-full inline-block mb-6 shadow-lg transform hover:scale-110 transition-transform duration-300">
                <MapPin className="text-white" size={48} />
              </div> */}
              <div className="flex justify-center space-x-2 mb-4">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              </div>
              <h3 className="text-3xl font-bold text-blue-900 mb-4">Nagpur, Maharashtra</h3>
              <p className="text-xl text-blue-700 mb-4">Serving all areas across Nagpur and surrounding regions</p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white/60 rounded-lg p-3">
                  <div className="text-blue-800 font-semibold text-sm">Service Areas</div>
                  <div className="text-blue-700 text-xs">20+ Locations</div>
                </div>
                <div className="bg-white/60 rounded-lg p-3">
                  <div className="text-blue-800 font-semibold text-sm">Response Time</div>
                  <div className="text-blue-700 text-xs">Within 2 Hours</div>
                </div>
              </div>
              <div className="flex justify-center space-x-4 mt-4">
                <div className="bg-blue-300/50 px-3 py-1 rounded-full text-blue-800 text-sm font-medium">24/7 Service</div>
                <div className="bg-blue-300/50 px-3 py-1 rounded-full text-blue-800 text-sm font-medium">Free Quote</div>
              </div>
              <div className="mt-4 text-blue-800 text-sm">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Licensed & Insured</span>
                </div>
              </div>
            </div>
            <div className="flex-1 min-w-[300px] max-w-[480px] w-full flex justify-center h-[400px]">
              <iframe
                title="Nagpur Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.760964274362!2d79.0881543149326!3d21.14580098592747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c07b6e6b7b2b%3A0x8e8b8b8b8b8b8b8b!2sNagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: '1rem', minWidth: '300px', maxWidth: '480px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;