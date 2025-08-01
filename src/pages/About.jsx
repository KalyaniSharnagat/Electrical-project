import React, { useEffect, useState } from 'react';
import { Award, Users, Clock, CheckCircle, Zap, Shield, Target, Heart, Camera } from 'lucide-react';

const MAX_IMAGES = 5;
const team = [
  {
    key: 'team-1',
    img: 'https://randomuser.me/api/portraits/men/45.jpg',
    name: 'Gajanan Sharma',
    role: 'Founder & Master Electrician',
    desc: '15+ years of experience in residential and commercial electrical work.'
  },
  {
    key: 'team-2',
    img: 'https://randomuser.me/api/portraits/men/46.jpg',
    name: 'Rajesh Singh',
    role: 'Senior Electrician',
    desc: 'Specialist in commercial electrical systems and industrial installations.'
  },
  {
    key: 'team-3',
    img: 'https://randomuser.me/api/portraits/men/47.jpg',
    name: 'Manoj Kumar',
    role: 'Residential Specialist',
    desc: 'Expert in home electrical systems, smart home installations, and energy-efficient solutions.'
  }
];

const About = ({ loggedIn, isAdmin }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTeamIdx, setModalTeamIdx] = useState(null);
  const [modalImgIdx, setModalImgIdx] = useState(null);
  const [images, setImages] = useState({}); // {teamIdx: [img1, img2, ...]}

  useEffect(() => {
    setIsVisible(true);
    const stored = localStorage.getItem('teamProfileImages');
    if (stored) setImages(JSON.parse(stored));
  }, []);

  const handleOpenModal = (teamIdx, imgIdx = null) => {
    setModalTeamIdx(teamIdx);
    setModalImgIdx(imgIdx);
    setModalOpen(true);
  };
  const handleCloseModal = () => {
    setModalOpen(false);
    setModalTeamIdx(null);
    setModalImgIdx(null);
  };
  const handleSaveImage = (imgData) => {
    setImages(prev => {
      const arr = Array.isArray(prev[modalTeamIdx]) ? [...prev[modalTeamIdx]] : [];
      if (modalImgIdx !== null) {
        arr[modalImgIdx] = imgData;
      } else {
        arr.push(imgData);
      }
      const newImages = { ...prev, [modalTeamIdx]: arr.slice(0, MAX_IMAGES) };
      localStorage.setItem('teamProfileImages', JSON.stringify(newImages));
      return newImages;
    });
  };
  const handleRemoveImage = (teamIdx, imgIdx) => {
    setImages(prev => {
      const arr = Array.isArray(prev[teamIdx]) ? [...prev[teamIdx]] : [];
      arr.splice(imgIdx, 1);
      const newImages = { ...prev, [teamIdx]: arr };
      localStorage.setItem('teamProfileImages', JSON.stringify(newImages));
      return newImages;
    });
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Removed ProfileCardEditor team cards */}
      {/* Hero Section - Increased Height */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-32 min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 opacity-40">
          <img
            src="https://images.pexels.com/photos/159045/the-interior-of-the-repair-interior-design-159045.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="About hero background"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h1 className="text-6xl md:text-8xl font-bold mb-8">About Shree Gajanan Electrician</h1>
            <p className="text-2xl md:text-3xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
              Your trusted electrical partner with over 15 years of experience serving Mumbai and surrounding areas.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fadeInLeft">
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Story</h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Founded in 2009, Shree Gajanan Electrician Services began as a small family business 
                  with a simple mission: to provide reliable, safe, and affordable electrical services 
                  to our community.
                </p>
                <p>
                  Over the years, we've grown from a one-person operation to a trusted team of licensed 
                  electricians, but our commitment to quality and customer satisfaction remains unchanged.
                </p>
                <p>
                  Today, we're proud to serve hundreds of satisfied customers across Mumbai, handling 
                  everything from simple repairs to complex commercial installations with the same 
                  dedication and professionalism.
                </p>
                <p>
                  Our journey has been marked by continuous learning, adapting to new technologies, and expanding our services to meet the evolving needs of our clients. We have successfully completed major residential, commercial, and industrial projects, earning a reputation for excellence and reliability.
                </p>
                <p>
                  We believe in building lasting relationships with our clients, partners, and the community. Our team regularly participates in training and certification programs to stay updated with the latest industry standards and safety protocols.
                </p>
                <p>
                  As we look to the future, our goal is to continue delivering top-notch electrical solutions, embracing innovation, and upholding the values that have made us a trusted name in the industry.
                </p>
              </div>
            </div>
            
            <div className="animate-fadeInRight">
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Electrical work"
                  className="rounded-2xl shadow-2xl w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent rounded-2xl"></div>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-xl mt-8 border border-blue-100">
                <div className="grid grid-cols-2 gap-8">
                  {[
                    { number: "15+", label: "Years Experience", icon: <Award className="text-blue-600" size={24} /> },
                    { number: "500+", label: "Happy Customers", icon: <Users className="text-green-600" size={24} /> },
                    { number: "24/7", label: "Emergency Service", icon: <Clock className="text-yellow-600" size={24} /> },
                    { number: "100%", label: "Satisfaction Rate", icon: <CheckCircle className="text-red-600" size={24} /> }
                  ].map((stat, index) => (
                    <div key={index} className="text-center group">
                      <div className="flex justify-center mb-2 group-hover:scale-110 transition-transform duration-300">
                        {stat.icon}
                      </div>
                      <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:text-blue-700 transition-colors">
                        {stat.number}
                      </div>
                      <div className="text-gray-600 text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core values guide everything we do and help us deliver exceptional service to our customers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Award className="text-blue-600" size={40} />,
                title: "Quality",
                description: "We never compromise on quality, using only the best materials and proven techniques.",
                color: "blue"
              },
              {
                icon: <Users className="text-yellow-600" size={40} />,
                title: "Trust",
                description: "Building long-term relationships based on honesty, transparency, and reliability.",
                color: "yellow"
              },
              {
                icon: <Clock className="text-green-600" size={40} />,
                title: "Punctuality",
                description: "Respecting your time with prompt arrivals and efficient completion of work.",
                color: "green"
              },
              {
                icon: <Shield className="text-red-600" size={40} />,
                title: "Safety",
                description: "Prioritizing safety in every job, protecting both our team and your property.",
                color: "red"
              }
            ].map((value, index) => (
              <div 
                key={index}
                className="group text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fadeInUp"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={`bg-${value.color}-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {value.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-4 group-hover:text-blue-600 transition-colors">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Meet Our Expert Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our skilled and experienced electricians are dedicated to providing you with the best service possible.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                name: "Gajanan Sharma",
                role: "Founder & Master Electrician",
                experience: "15+ years of experience in residential and commercial electrical work. Licensed and certified in all aspects of electrical installation and repair.",
                image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400"
              },
              {
                name: "Rajesh Singh",
                role: "Senior Electrician",
                experience: "Specialist in commercial electrical systems and industrial installations. 10+ years of experience with complex electrical projects.",
                image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400"
              },
              {
                name: "Manoj Kumar",
                role: "Residential Specialist",
                experience: "Expert in home electrical systems, smart home installations, and energy-efficient solutions. 8+ years of residential experience.",
                image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400"
              }
            ].map((member, index) => (
              <div 
                key={index}
                className="group text-center animate-fadeInUp"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="relative mb-6">
                  <div className="w-40 h-40 rounded-full overflow-hidden mx-auto mb-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-semibold mb-2 group-hover:text-blue-600 transition-colors">{member.name}</h3>
                <p className="text-blue-600 mb-4 font-medium">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.experience}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Certifications & Licenses</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We maintain all required certifications and licenses to ensure professional, safe, and compliant electrical work.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Licensed Electrician', icon: <Award className="text-green-600" size={32} /> },
              { title: 'Insured & Bonded', icon: <Shield className="text-blue-600" size={32} /> },
              { title: 'Safety Certified', icon: <CheckCircle className="text-yellow-600" size={32} /> },
              { title: 'Code Compliant', icon: <Target className="text-red-600" size={32} /> }
            ].map((cert, index) => (
              <div 
                key={index} 
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 text-center transform hover:-translate-y-2 animate-fadeInUp"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  {cert.icon}
                </div>
                <h3 className="font-semibold text-gray-900 text-lg group-hover:text-blue-600 transition-colors">{cert.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center animate-fadeInUp">
            <div className="flex justify-center mb-8">
              <div className="bg-yellow-400 p-4 rounded-full">
                <Heart className="text-blue-900" size={48} />
              </div>
            </div>
            <h2 className="text-4xl font-bold mb-8">Our Mission</h2>
            <p className="text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
              To provide safe, reliable, and professional electrical services that exceed our customers' expectations 
              while building lasting relationships based on trust, quality, and exceptional service.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;