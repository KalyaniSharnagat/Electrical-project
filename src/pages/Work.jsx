import React, { useEffect, useState } from 'react';
import { Award, Home, Building, Zap, Lightbulb, Wrench, ArrowRight, User, Plus, X } from 'lucide-react';
// import ImageWithUploadButton from '../components/ImageWithUploadButton';

const projects = [
  {
    iconType: 'Home', 
    title: 'Modern Home Wiring',
    description: 'Complete rewiring and smart lighting installation for a 3BHK residence.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=compress&w=600',
    color: 'blue',
    clientName: 'Mr. Nikhil Patel',
    clientLocation: 'Andheri West, Nagpur',
    completionDate: 'March 2024'
  },
  {
    iconType: 'Building', 
    title: 'Office Electrical Setup',
    description: 'Full electrical setup for a new office space, including network wiring.',
    image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=compress&w=600',
    color: 'green',
    clientName: 'Tech Solutions Pvt Ltd',
    clientLocation: 'Bandra Kurla Complex, Nagpur',
    completionDate: 'February 2024'
  },
  {
    iconType: 'Zap', 
    title: 'Retail Lighting Upgrade',
    description: 'Energy-efficient LED lighting upgrade for a retail store.',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=compress&w=600',
    color: 'yellow',
    clientName: 'Fashion Mart Store',
    clientLocation: 'Juhu, Nagpur',
    completionDate: 'January 2024'
  },
  {
    iconType: 'Lightbulb', 
    title: 'Smart Home Automation',
    description: 'Installation of smart switches, sensors, and energy monitoring systems.',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=compress&w=600',
    color: 'purple',
    clientName: 'Mrs. Priya Sharma',
    clientLocation: 'Powai, Nagpur',
    completionDate: 'December 2023'
  },
  {
    iconType: 'Wrench', 
    title: 'Industrial Panel Upgrade',
    description: 'Upgrading electrical panels for increased safety and capacity.',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=compress&w=600',
    color: 'red',
    clientName: 'Industrial Manufacturing Co.',
    clientLocation: 'Navi Nagpur',
    completionDate: 'November 2023'
  },
  {
    iconType: 'Award', 
    title: 'Award-Winning Project',
    description: 'Recognized for excellence in commercial electrical design and execution.',
    image: './ele-image.png',
    
    color: 'orange',
    clientName: 'Luxury Hotel Chain',
    clientLocation: 'Colaba, Nagpur',
    completionDate: 'October 2023'
  },
  {
    iconType: 'Zap', 
    title: 'Emergency Electrical Repair',
    description: '24/7 emergency electrical repair services for urgent electrical issues.',
    image: './ele1-image.png',
    color: 'indigo',
    clientName: 'Mr. Amit Kumar',
    clientLocation: 'Worli, Nagpur',
    completionDate: 'September 2023'
  },
  {
    iconType: 'Home', 
    title: 'Solar Panel Installation',
    description: 'Complete solar panel installation and electrical integration for residential properties.',
    image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=compress&w=600',
    color: 'teal',
    clientName: 'Mr. & Mrs. Desai',
    clientLocation: 'Thane, Nagpur',
    completionDate: 'August 2023'
  },
];

const Work = ({ loggedIn, isAdmin }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [clientProjects, setClientProjects] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [modalImage, setModalImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    clientName: '',
    clientLocation: '',
    completionDate: ''
  });

  // Function to render icons based on iconType
  const renderIcon = (iconType, size = 40) => {
    switch (iconType) {
      case 'Home':
        return <Home size={size} />;
      case 'Building':
        return <Building size={size} />;
      case 'Zap':
        return <Zap size={size} />;
      case 'Lightbulb':
        return <Lightbulb size={size} />;
      case 'Wrench':
        return <Wrench size={size} />;
      case 'Award':
        return <Award size={size} />;
      default:
        return <Home size={size} />;
    }
  };

  useEffect(() => {
    setIsVisible(true);
    // Load client projects from localStorage
    const stored = localStorage.getItem('clientProjects');
    if (stored) {
      setClientProjects(JSON.parse(stored));
    }
  }, []);

  const handleAddProject = () => {
    if (newProject.title && newProject.description && newProject.clientName) {
      const project = {
        ...newProject,
        id: Date.now(),
        image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=600',
        iconType: 'Home',
        color: 'blue'
      };
      const updatedProjects = [...clientProjects, project];
      setClientProjects(updatedProjects);
      localStorage.setItem('clientProjects', JSON.stringify(updatedProjects));
      setNewProject({ title: '', description: '', clientName: '', clientLocation: '', completionDate: '' });
      setShowAddForm(false);
      
      // Show success message
      alert('Project added successfully!');
    }
  };

  const handleRemoveProject = (id) => {
    const updatedProjects = clientProjects.filter(project => project.id !== id);
    setClientProjects(updatedProjects);
    localStorage.setItem('clientProjects', JSON.stringify(updatedProjects));
  };

  const openModal = (imageSrc, imageAlt) => {
    setModalImage({ src: imageSrc, alt: imageAlt });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalImage(null);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-32 min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 opacity-40">
          <img
            src="https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Work hero background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}> 
            <h1 className="text-6xl md:text-8xl font-bold mb-8">Our Portfolio & Projects</h1>
            <p className="text-2xl md:text-3xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
              Discover our recent electrical projects and see the quality and expertise we bring to every job.
            </p>
          </div>
        </div>
      </section>

      {/* All Projects Section - Moved to Top */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">All Projects</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our complete portfolio showcasing both company projects and client contributions.
            </p>
            {loggedIn && (
              <button
                onClick={() => setShowAddForm(true)}
                className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 flex items-center mx-auto"
              >
                <Plus size={20} className="mr-2" />
                Add Your Project
              </button>
            )}
          </div>

          {/* Combined Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* Company Projects */}
            {projects.map((project, index) => (
              <div
                key={`company-${index}`}
                className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => openModal(project.image, project.title)}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
                  <div className={`absolute top-4 left-4 bg-blue-600 p-3 rounded-full text-white group-hover:scale-110 transition-transform duration-300 pointer-events-none`}>
                    {renderIcon(project.iconType)}
                  </div>
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-semibold pointer-events-none">
                    Company
                  </div>
                  <div className="absolute top-4 right-12 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-semibold mb-4 text-gray-900 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                  <div className="border-t pt-4">
                    <div className="flex items-center mb-2">
                      <User size={16} className="text-blue-600 mr-2" />
                      <span className="text-sm font-medium text-gray-700">{project.clientName}</span>
                    </div>
                    <div className="text-sm text-gray-500 mb-1">{project.clientLocation}</div>
                    <div className="text-sm text-gray-500">Completed: {project.completionDate}</div>
                  </div>
                </div>
              </div>
            ))}

            {/* Client Projects */}
            {clientProjects.map((project, index) => (
              <div
                key={`client-${project.id}`}
                className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fadeInUp"
                style={{ animationDelay: `${(projects.length + index) * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => openModal(project.image, project.title)}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
                  <div className="absolute top-4 left-4 bg-green-600 p-3 rounded-full text-white group-hover:scale-110 transition-transform duration-300 pointer-events-none">
                    {renderIcon(project.iconType || 'Home')}
                  </div>
                  <div className="absolute top-4 right-4 bg-green-600 text-white px-2 py-1 rounded-full text-xs font-semibold pointer-events-none">
                    Client
                  </div>
                  <div className="absolute top-4 right-12 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                  {loggedIn && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveProject(project.id);
                      }}
                      className="absolute bottom-4 right-4 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-semibold mb-4 text-gray-900 group-hover:text-green-600 transition-colors">{project.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                  <div className="border-t pt-4">
                    <div className="flex items-center mb-2">
                      <User size={16} className="text-green-600 mr-2" />
                      <span className="text-sm font-medium text-gray-700">{project.clientName}</span>
                    </div>
                    <div className="text-sm text-gray-500 mb-1">{project.clientLocation}</div>
                    <div className="text-sm text-gray-500">Completed: {project.completionDate}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {projects.length === 0 && clientProjects.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <User size={64} className="mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No Projects Yet</h3>
              <p className="text-gray-500">Be the first to showcase your electrical project!</p>
            </div>
          )}
        </div>
      </section>

      {/* Add Project Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Add Your Project</h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project Title</label>
                <input
                  type="text"
                  value={newProject.title}
                  onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Home Electrical Upgrade"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newProject.description}
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  placeholder="Describe your electrical project..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                <input
                  type="text"
                  value={newProject.clientName}
                  onChange={(e) => setNewProject({...newProject, clientName: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={newProject.clientLocation}
                  onChange={(e) => setNewProject({...newProject, clientLocation: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Andheri West, Nagpur"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Completion Date</label>
                <input
                  type="text"
                  value={newProject.completionDate}
                  onChange={(e) => setNewProject({...newProject, completionDate: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., March 2024"
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleAddProject}
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Add Project
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Featured Projects Section - Now Below */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Featured Projects</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From homes to offices and retail, our portfolio showcases a wide range of successful electrical works.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.slice(0, 6).map((project, index) => (
              <div
                key={index}
                className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className={`absolute top-4 left-4 bg-blue-600 p-3 rounded-full text-white group-hover:scale-110 transition-transform duration-300`}>
                    {renderIcon(project.iconType)}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-semibold mb-4 text-gray-900 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                  <div className="border-t pt-4">
                    <div className="flex items-center mb-2">
                      <User size={16} className="text-blue-600 mr-2" />
                      <span className="text-sm font-medium text-gray-700">{project.clientName}</span>
                    </div>
                    <div className="text-sm text-gray-500 mb-1">{project.clientLocation}</div>
                    <div className="text-sm text-gray-500">Completed: {project.completionDate}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Work CTA background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="animate-fadeInUp">
            <h2 className="text-4xl font-bold mb-6">Want to See More?</h2>
            <p className="text-2xl mb-10 text-blue-100">
              Contact us for a detailed portfolio or to discuss your next project with our expert team.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="/contact"
                className="group bg-gradient-to-r from-yellow-500 to-yellow-400 text-blue-900 px-10 py-4 rounded-lg font-semibold hover:from-yellow-400 hover:to-yellow-300 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Contact Us</span>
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

export default Work; 