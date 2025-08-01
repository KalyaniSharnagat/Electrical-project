import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Shield, Clock, Phone, CheckCircle, Star, ArrowRight, Award, Users, TrendingUp, Target, X } from 'lucide-react';
// import ClientImageUpload from '../components/ClientImageUpload';
// import ClientProjectImageUpload from '../components/ClientProjectImageUpload';

const Home = ({ loggedIn, isAdmin }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({ years: 0, clients: 0, satisfaction: 0 });
  const [modalImage, setModalImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Animated counters
    const animateCounters = () => {
      const targets = { years: 15, clients: 500, satisfaction: 100 };
      const duration = 2000;
      const steps = 60;
      const stepTime = duration / steps;
      
      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        
        setCounters({
          years: Math.floor(targets.years * progress),
          clients: Math.floor(targets.clients * progress),
          satisfaction: Math.floor(targets.satisfaction * progress)
        });
        
        if (currentStep >= steps) {
          clearInterval(timer);
          setCounters(targets);
        }
      }, stepTime);
    };
    
    setTimeout(animateCounters, 1000);
  }, []);

  const openModal = (imageSrc, imageAlt) => {
    console.log('Modal opening with:', imageSrc, imageAlt);
    setModalImage({ src: imageSrc, alt: imageAlt });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalImage(null);
  };

  return (
    <div className="min-h-screen pt-20">
  
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-32 min-h-screen flex items-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/40"></div>
          {/* Floating Elements */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-400/20 rounded-full animate-float"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-blue-400/20 rounded-full animate-float-delayed"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-white/10 rounded-full animate-float"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 ">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <div className="mb-6">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-blue-900 px-4 py-2 rounded-full text-sm font-bold animate-pulse">
                  ⚡ Nagpur's #1 Electrical Service
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                Professional 
                <span className="block bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 bg-clip-text text-transparent animate-shimmer">
                  Electricals
                </span>
                <span className="block">Services You Can Trust</span>
              </h1>
              
              <p className="text-xl md:text-2xl mb-10 text-blue-100 leading-relaxed">
                With over 15 years of experience, we provide reliable, safe, and affordable 
                electrical solutions for homes and businesses across Nagpur.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 mb-10">
                <Link 
                  to="/contact" 
                  className="group relative overflow-hidden bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500 text-blue-900 px-10 py-4 rounded-2xl font-bold hover:from-yellow-400 hover:via-yellow-300 hover:to-yellow-400 transition-all duration-500 text-center transform hover:scale-105 hover:shadow-2xl"
                >
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <span>Get Free Quote</span>
                    <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={20} />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </Link>
                
                <a 
                  href="tel:+919876543210" 
                  className="group border-2 border-white text-white px-10 py-4 rounded-2xl font-bold hover:bg-white hover:text-blue-900 transition-all duration-500 text-center transform hover:scale-105 backdrop-blur-sm"
                >
                  <span className="flex items-center justify-center space-x-2">
                    <Phone className="group-hover:animate-bounce" size={20} />
                    <span>Call Now</span>
                  </span>
                </a>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex items-center space-x-8 text-sm">
                <div className="flex items-center space-x-2">
                  <Shield className="text-green-400  licensed-phone" size={20} />
                  <span className='licensed'>Licensed & Insured</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="text-yellow-400" size={20} />
                  <span>15+ Years Experience</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="text-blue-400" size={20} />
                  <span>24/7 Emergency</span>
                </div>
              </div>
            </div>
            
            <div className={`relative transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              
              <div className="relative">
                {/* Main Card */}
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
                  <div className="text-center">
                    <div className="relative mb-6">
                      <div className="bg-gradient-to-br from-yellow-400 to-orange-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto shadow-2xl">
                        <Zap size={48} className="text-blue-900 animate-pulse" />
                      </div>
                      <div className="absolute inset-0 bg-yellow-400/30 rounded-full blur-xl animate-pulse"></div>
                    </div>
                    
                    <h3 className="text-3xl font-bold mb-4">24/7 Emergency Service</h3>
                    <p className="text-blue-200 text-lg mb-8">Available round the clock for urgent electrical issues</p>
                    
                    {/* Animated Stats */}
                    <div className="grid grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-yellow-400 mb-1">{counters.years}+</div>
                        <div className="text-sm text-blue-200">Years Experience</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-yellow-400 mb-1">{counters.clients}+</div>
                        <div className="text-sm text-blue-200">Happy Clients</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-yellow-400 mb-1">{counters.satisfaction}%</div>
                        <div className="text-sm text-blue-200">Satisfaction</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Cards */}
                <div className="absolute -top-4 -right-4 bg-green-500 text-white p-3 rounded-xl shadow-lg animate-bounce">
                  <CheckCircle size={24} />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-yellow-500 text-blue-900 p-3 rounded-xl shadow-lg animate-bounce" style={{ animationDelay: '1s' }}>
                  <Award size={24} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 animate-fadeInUp">
            <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4 inline-block">
              Why Choose Us
            </span>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Excellence in Every Connection</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We combine experience, reliability, and modern techniques to deliver exceptional electrical services that exceed expectations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: <Shield className="text-white-600" size={48} />,
                title: "Licensed & Insured",
                description: "Fully licensed electricians with comprehensive insurance coverage for complete peace of mind and professional assurance.",
                color: "blue",
                gradient: "from-blue-500 to-blue-600"
              },
              {
                icon: <Clock className="text-white-600" size={48} />,
                title: "Quick Response",
                description: "Lightning-fast response times with same-day service available for urgent electrical needs and emergency situations.",
                color: "green",
                gradient: "from-green-500 to-green-600"
              },
              {
                icon: <CheckCircle className="text-white-600" size={48} />,
                title: "Quality Guaranteed",
                description: "All our work comes with a satisfaction guarantee and comprehensive warranty on parts and labor for lasting peace of mind.",
                color: "purple",
                gradient: "from-purple-500 to-purple-600"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 animate-fadeInUp border border-gray-100"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-50 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className={`bg-gradient-to-br ${feature.gradient} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                    <div className="text-white">
                      {feature.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
                
                <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${feature.gradient} rounded-b-3xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 animate-fadeInUp">
            <span className="bg-yellow-100 text-yellow-600 px-4 py-2 rounded-full text-sm font-semibold mb-4 inline-block">
              Our Expertise
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">Comprehensive Electrical Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From simple repairs to complex installations, we provide all electrical services with professional expertise and guaranteed quality.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              { 
                name: 'Residential Building', 
                image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=400',
                icon: <Zap className="text-yellow-400" size={24} />,
                description: 'Complete home electrical solutions'
              },
              { 
                name: 'Commercial Building', 
                image: 'https://images.pexels.com/photos/159045/the-interior-of-the-repair-interior-design-159045.jpeg?auto=compress&cs=tinysrgb&w=400',
                icon: <Zap className="text-blue-400" size={24} />,
                description: 'Professional business electrical services'
              },
              { 
                name: 'Emergency Repairs', 
                image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=400',
                icon: <Zap className="text-red-400" size={24} />,
                description: '24/7 urgent electrical assistance'
              },
              { 
                name: 'Panel Upgrades', 
                image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=400',
                icon: <Zap className="text-green-400" size={24} />,
                description: 'Modern electrical panel solutions'
              },
              { 
                name: 'Lighting Installation', 
                image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=400',
                icon: <Zap className="text-purple-400" size={24} />,
                description: 'Beautiful and efficient lighting'
              },
              { 
                name: 'Outlet Installation', 
                image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=400',
                icon: <Zap className="text-indigo-400" size={24} />,
                description: 'Modern outlet and USB solutions'
              },
              { 
                name: 'Interior Work', 
                image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=400',
                icon: <Zap className="text-orange-400" size={24} />,
                description: 'Comprehensive safety inspections'
              },
              { 
                name: 'Smart Home Setup', 
                image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=400',
                icon: <Zap className="text-teal-400" size={24} />,
                description: 'Future-ready smart solutions'
              }
            ].map((service, index) => (
              <div 
                key={index} 
                className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => openModal(service.image, service.name)}>
                  <img 
                    src={service.image} 
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none"></div>
                  <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm p-2 rounded-xl pointer-events-none">
                    {service.icon}
                  </div>
                  <div className="absolute bottom-4 left-4 text-white pointer-events-none">
                    <h3 className="font-bold text-lg">{service.name}</h3>
                  </div>
                  <div className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center animate-fadeInUp">
            <Link 
              to="/services" 
              className="group relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-blue-600 text-white px-12 py-4 rounded-2xl font-bold hover:from-blue-700 hover:via-blue-800 hover:to-blue-700 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl inline-flex items-center space-x-2"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <span className="relative z-10">View All Services</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={20} />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 animate-fadeInUp">
            <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-semibold mb-4 inline-block">
              Client Reviews
            </span>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">What Our Clients Say</h2>
            <p className="text-xl text-gray-600">Real feedback from our satisfied customers across Mumbai</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 ">
            {[
              {
                name: "Nikhil Sharma",
                role: "Homeowner, Andheri",
                text: "Exceptional service! The team was professional, punctual, and solved our electrical issues quickly. Their attention to detail and safety measures were impressive. Highly recommended for any electrical work!",
                rating: 5,
                image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=compress&w=150"
              },
              {
                name: "Priya Patel",
                role: "Business Owner, Bandra",
                text: "Outstanding electrical work for our office renovation. They completed the project on time and within budget. The quality of work and professionalism exceeded our expectations. Will definitely use their services again.",
                rating: 5,
                image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150"
              },
              {
                name: "Amit Kumar",
                role: "Resident, Powai",
                text: "Emergency electrical service at its best! They responded immediately to our power outage and restored everything within hours. Professional, reliable, and reasonably priced. Truly grateful for their quick response.",
                rating: 5,
                image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150"
              }
            ].map((testimonial, index) => (
              <div 
                key={index} 
                className="group bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 animate-fadeInUp border border-gray-100"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-blue-100 group-hover:border-blue-200 transition-colors duration-300">
                    <img 
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                    <div className="flex mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="text-yellow-400 fill-current" size={16} />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 italic leading-relaxed">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/30"></div>
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'url("https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1920")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundAttachment: 'fixed'
            }}
          ></div>
          
          {/* Animated Elements */}
          <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400/10 rounded-full animate-float"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-white/10 rounded-full animate-float-delayed"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="animate-fadeInUp">
            <span className="bg-yellow-400 text-blue-900 px-4 py-2 rounded-full text-sm font-bold mb-6 inline-block">
              Ready to Get Started?
            </span>
            <h2 className="text-5xl font-bold mb-6">Need Electrical Work Done?</h2>
            <p className="text-2xl mb-12 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Get a free quote today and experience professional electrical services that exceed expectations. Available 24/7 for emergencies.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-8 justify-center">
              <Link 
                to="/contact" 
                className="group relative overflow-hidden bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500 text-blue-900 px-12 py-4 rounded-2xl font-bold hover:from-yellow-400 hover:via-yellow-300 hover:to-yellow-400 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <span>Get Free Quote</span>
                  <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={20} />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </Link>
              
              <a 
                href="tel:+919876543210" 
                className="group flex items-center justify-center space-x-2 border-2 border-white text-white px-12 py-4 rounded-2xl font-bold hover:bg-white hover:text-blue-900 transition-all duration-500 transform hover:scale-105 backdrop-blur-sm"
              >
                <Phone className="group-hover:animate-bounce" size={20} />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {isModalOpen && modalImage && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-90">
          <div className="relative max-w-4xl max-h-[90vh] mx-4">
            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 z-10 p-2 text-white hover:text-gray-300 transition-colors"
            >
              <X size={24} />
            </button>
            
            {/* Image */}
            <img
              src={modalImage.src}
              alt={modalImage.alt}
              className="w-full h-auto max-h-[90vh] object-contain rounded-lg shadow-2xl"
            />
          </div>
          
          {/* Backdrop click to close */}
          <div 
            className="absolute inset-0 -z-10" 
            onClick={closeModal}
          />
        </div>
      )}
    </div>
  );
};

export default Home;