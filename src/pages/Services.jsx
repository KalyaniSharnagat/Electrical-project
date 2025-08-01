import React, { useEffect, useState } from 'react';
import { Home, Building, Zap, Shield, Lightbulb, Wrench, Gauge, Wifi, ArrowRight, CheckCircle, X } from 'lucide-react';
// import ImageWithUploadButton from '../components/ImageWithUploadButton';

const Services = ({ loggedIn, isAdmin }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [modalImage, setModalImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const openModal = (imageSrc, imageAlt) => {
    setModalImage({ src: imageSrc, alt: imageAlt });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalImage(null);
  };

  const services = [
    {
      icon: <Home size={40} />,
      title: "Residential Wiring",
      description: "Complete home wiring solutions including new installations, rewiring, and upgrades for modern electrical needs.",
      features: ["New home wiring", "Rewiring old homes", "Circuit additions", "Code compliance"],
      image: "./ele9-image.png",
      // color: "blue"
    },
    {
      icon: <Building size={40} />,
      title: "Commercial Electrical",
      description: "Professional commercial electrical services for offices, retail spaces, and industrial facilities.",
      features: ["Office electrical setup", "Retail lighting", "Industrial wiring", "Maintenance contracts"],
      image: "./ele8-image.png",
      // color: "green"
    },
    {
      icon: <Zap size={40} />,
      title: "Emergency Repairs",
      description: "24/7 emergency electrical services for urgent issues that need immediate attention.",
      features: ["Power outages", "Electrical fires", "Urgent repairs", "Safety inspections"],
      image: "./ele7-image.png",
      // color: "red"
    },
    {
      icon: <Shield size={40} />,
      title: "Panel Upgrades",
      description: "Electrical panel upgrades and replacements to handle modern electrical demands safely.",
      features: ["Panel replacement", "Circuit breaker upgrades", "Service upgrades", "Safety improvements"],
      image: "./ele6-image.png",
      color: "purple"
    },
    {
      icon: <Lightbulb size={40} />,
      title: "Lighting Installation",
      description: "Professional lighting solutions for both indoor and outdoor spaces with modern fixtures.",
      features: ["LED lighting", "Outdoor lighting", "Security lighting", "Smart lighting systems"],
      image: "./ele5-image.png",
      color: "yellow"
    },
    {
      icon: <Wrench size={40} />,
      title: "Outlet Installation",
      description: "New outlet installations, GFCI outlets, and USB charging stations for modern convenience.",
      features: ["New outlets", "GFCI protection", "USB outlets", "Outdoor outlets"],
      image: "./ele4-image.png",
      color: "indigo"
    },
    {
      icon: <Gauge size={40} />,
      title: "Electrical Inspection",
      description: "Comprehensive electrical inspections to ensure safety and code compliance for your property.",
      features: ["Safety inspections", "Code compliance", "Pre-purchase inspections", "Insurance inspections"],
      image: "./ele3-image.png",
      color: "orange"
    },
    {
      icon: <Wifi size={40} />,
      title: "Smart Home Setup",
      description: "Modern smart home electrical installations including automation and energy management systems.",
      features: ["Smart switches", "Home automation", "Energy monitoring", "Smart thermostats"],
      image: "./ele2-image.png",
      color: "teal"
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section - Increased Height */}
      <section 
        className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-32 min-h-screen flex items-center overflow-hidden"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/159045/the-interior-of-the-repair-interior-design-159045.jpeg?auto=compress&cs=tinysrgb&w=1920")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 opacity-40">
          {/* <ImageWithUploadButton
            src="https://images.pexels.com/photos/159045/the-interior-of-the-repair-interior-design-159045.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Services hero background"
            storageKey="services-hero-background"
            isAdmin={isAdmin}
            className="w-full h-full object-cover"
            showCameraIcon={true}
          /> */}
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h1 className="text-6xl md:text-8xl font-bold mb-8">Our Electrical Services</h1>
            <p className="text-2xl md:text-3xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
              Comprehensive electrical solutions for residential and commercial properties with professional expertise and guaranteed quality.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Complete Electrical Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From simple repairs to complex installations, we provide all electrical services you need with professional expertise.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => openModal(service.image, service.title)}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none`}></div>
                  <div className={`absolute top-4 left-4 bg-${service.color}-600 p-3 rounded-full text-white group-hover:scale-110 transition-transform duration-300 pointer-events-none`}>
                    {service.icon}
                  </div>
                  <div className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-semibold mb-4 text-gray-900 group-hover:text-blue-600 transition-colors">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="text-green-500 mr-3 flex-shrink-0" size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Service Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a systematic approach to ensure quality work and customer satisfaction.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Contact & Consultation",
                description: "Get in touch with us to discuss your electrical needs and schedule a consultation.",
            
              },
              {
                step: "2",
                title: "Inspection & Quote",
                description: "We inspect your electrical system and provide a detailed quote for the required work.",
          
              },
              {
                step: "3",
                title: "Professional Installation",
                description: "Our skilled electricians complete the work safely and efficiently with quality materials.",
          
              },
              {
                step: "4",
                title: "Testing & Warranty",
                description: "We test all work thoroughly and provide warranty coverage for your peace of mind.",
          
              }
            ].map((process, index) => (
              <div 
                key={index}
                className="text-center animate-fadeInUp"
                style={{ animationDelay: `${index * 200}ms`}}
              >
                <div className="relative mb-6">
                  <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white w-20 h-20  flex items-center justify-center mx-auto text-2xl font-bold shadow-lg hover:scale-110 transition-transform duration-300">
                    {process.step}
                  </div>
                  <div className="text-4xl absolute -top-2 -right-2">
                    {process.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">{process.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {process.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Services */}
      <section className="py-20 bg-gradient-to-r from-red-50 to-red-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fadeInUp">
            <div className="flex justify-center mb-6">
              <div className="bg-red-600 p-4 rounded-full animate-pulse">
                <Zap className="text-white" size={48} />
              </div>
            </div>
            <h2 className="text-4xl font-bold text-red-900 mb-6">Emergency Electrical Services</h2>
            <p className="text-xl text-red-700 max-w-3xl mx-auto mb-10">
              Electrical emergencies can happen anytime. We're available 24/7 to handle urgent electrical issues safely and quickly.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              "Power Outages", "Electrical Fires", "Sparking Outlets", "Tripped Breakers",
              "Damaged Wiring", "Electrical Shocks", "Burning Smells", "Flickering Lights"
            ].map((emergency, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 text-center transform hover:-translate-y-2 animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                  <Zap className="text-red-600" size={24} />
                </div>
                <h3 className="font-semibold text-red-900 text-lg">{emergency}</h3>
              </div>
            ))}
          </div>
          
          <div className="text-center animate-fadeInUp">
            <a 
              href="tel:+919876543210" 
              className="group bg-gradient-to-r from-red-600 to-red-700 text-white px-10 py-4 rounded-lg font-semibold hover:from-red-700 hover:to-red-800 transition-all duration-300 inline-flex items-center space-x-2 transform hover:scale-105 hover:shadow-xl"
            >
              <span>Call Emergency Line: +91 9876543210</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1920")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="animate-fadeInUp">
            <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-2xl mb-10 text-blue-100">
              Contact us today for a free consultation and quote for your electrical needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a 
                href="/contact" 
                className="group bg-gradient-to-r from-yellow-500 to-yellow-400 text-blue-900 px-10 py-4 rounded-lg font-semibold hover:from-yellow-400 hover:to-yellow-300 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Get Free Quote</span>
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </span>
              </a>
              <a 
                href="tel:+919876543210" 
                className="border-2 border-white text-white px-10 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all duration-300 transform hover:scale-105"
              >
                Call Now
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

export default Services;