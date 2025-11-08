import React, { useState, useEffect } from "react";

const CampusFacilities = () => {
  const [selectedImages, setSelectedImages] = useState({});
  const [isMobile, setIsMobile] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [modalData, setModalData] = useState(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const facilities = [
    {
      id: 1,
      title: "Spacious Lecture Halls",
      description: "Designed for interactive learning with modern audio-visual equipment and comfortable seating arrangements.",
      image: "/images/facilities/lecture-halls/main-hall.jpeg",
      gallery: [
        "/images/facilities/lecture-halls/hall1.jpeg",
        "/images/facilities/lecture-halls/hall2.jpeg",
        "/images/facilities/lecture-halls/hall3.jpeg",
      ],
      features: [
        "Interactive whiteboards",
        "Comfortable seating",
        "Modern AV systems",
        "Excellent acoustics",
      ],
      category: "academic",
      capacity: "200+ students",
      icon: "🏛️"
    },
    {
      id: 2,
      title: "ICT Labs",
      description: "Fully equipped with modern computers and high-speed internet for cutting-edge technology education.",
      image: "/images/facilities/ict-labs/main.jpeg",
      gallery: [
        "/images/facilities/ict-labs/1.jpeg",
        "/images/facilities/ict-labs/2.jpeg",
        "/images/facilities/ict-labs/3.jpeg",
      ],
      features: [
        "Latest computers",
        "High-speed internet",
        "Programming software",
        "Networking equipment",
      ],
      category: "technology",
      capacity: "50 workstations",
      icon: "💻"
    },
    {
      id: 3,
      title: "Beauty & Wellness Labs",
      description: "Industry-standard equipment for practical training in beauty therapy and wellness treatments.",
      image: "/images/facilities/beauty-labs/main.jpeg",
      gallery: [
        "/images/facilities/beauty-labs/1.jpeg",
        "/images/facilities/beauty-labs/2.jpeg",
        "/images/facilities/beauty-labs/3.jpeg",
      ],
      features: [
        "Professional equipment",
        "Sanitary workstations",
        "Modern treatment beds",
        "Product dispensers",
      ],
      category: "practical",
      capacity: "25 stations",
      icon: "💄"
    },
    {
      id: 4,
      title: "Music Training Rooms",
      description: "Furnished with professional instruments and sound-proofed for optimal learning environment.",
      image: "/images/facilities/music-rooms/main.jpeg",
      gallery: [
        "/images/facilities/music-rooms/1.jpeg",
        "/images/facilities/music-rooms/2.jpeg",
        "/images/facilities/music-rooms/3.jpeg",
      ],
      features: [
        "Professional instruments",
        "Sound-proofing",
        "Recording equipment",
        "Practice rooms",
      ],
      category: "creative",
      capacity: "15 musicians",
      icon: "🎵"
    },
    {
      id: 5,
      title: "Driving Training Grounds",
      description: "Safe and accessible training areas designed for comprehensive driver education.",
      image: "/images/facilities/driving-grounds/main.jpeg",
      gallery: [
        "/images/facilities/driving-grounds/1.jpeg",
        "/images/facilities/driving-grounds/2.jpeg",
        "/images/facilities/driving-grounds/3.jpeg",
      ],
      features: [
        "Dedicated training area",
        "Safety equipment",
        "Various road scenarios",
        "Professional instructors",
      ],
      category: "practical",
      capacity: "10 vehicles",
      icon: "🚗"
    },
    {
      id: 6,
      title: "Student Social Areas",
      description: "Comfortable spaces designed for relaxation, collaboration, and social interaction.",
      image: "/images/facilities/social-areas/main.jpeg",
      gallery: [
        "/images/facilities/social-areas/1.jpeg",
        "/images/facilities/social-areas/2.jpeg",
        "/images/facilities/social-areas/3.jpeg",
      ],
      features: [
        "Comfortable seating",
        "Wi-Fi access",
        "Collaborative spaces",
        "Recreation areas",
      ],
      category: "social",
      capacity: "100+ students",
      icon: "👥"
    },
  ];

  // Modal handler function
  const handleModalAction = (modalType, data = null) => {
    setActiveModal(modalType);
    setModalData(data);
  };

  const closeModal = () => {
    setActiveModal(null);
    setModalData(null);
  };

  // Modal Components
  const ModalWrapper = ({ children, onClose }) => (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl max-w-md w-full p-6 animate-scaleIn shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );

  const ScheduleTourModal = ({ onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">🏛️</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Schedule Campus Tour</h3>
          <p className="text-gray-600 text-sm">Experience our world-class facilities in person</p>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input type="text" placeholder="John Doe" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input type="email" placeholder="your.email@example.com" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
            <input type="tel" placeholder="+254 712 345 678" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
            <input type="date" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Interested Programs</label>
            <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all">
              <option>Select programs of interest</option>
              <option>ICT & Technology</option>
              <option>Beauty Therapy</option>
              <option>Business Management</option>
              <option>Creative Arts</option>
              <option>Driving School</option>
              <option>Multiple Programs</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl">
            Schedule Tour
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">
            Cancel
          </button>
        </div>
      </div>
    </ModalWrapper>
  );

  const VirtualTourModal = ({ onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6 text-center">
        <div className="w-20 h-20 bg-gradient-to-r from-[#d4af37] to-[#ffed4e] rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">🎥</span>
        </div>
        <h3 className="text-2xl font-bold text-[#001f3f] mb-2">Virtual Campus Tour</h3>
        <p className="text-gray-600 mb-6">
          Explore our facilities from anywhere in the world with our interactive virtual tour.
        </p>
        
        <div className="bg-gradient-to-r from-gray-50 to-blue-50/50 p-4 rounded-xl border border-gray-200/50">
          <h4 className="font-semibold text-[#001f3f] mb-3">Available Tours:</h4>
          <div className="space-y-3 text-left">
            <button className="w-full text-left p-3 bg-white rounded-lg border border-gray-200 hover:border-[#d4af37] transition-colors">
              <div className="font-medium text-[#001f3f]">Main Campus Overview</div>
              <div className="text-sm text-gray-600">15-minute guided tour</div>
            </button>
            <button className="w-full text-left p-3 bg-white rounded-lg border border-gray-200 hover:border-[#d4af37] transition-colors">
              <div className="font-medium text-[#001f3f]">ICT Facilities</div>
              <div className="text-sm text-gray-600">10-minute tech tour</div>
            </button>
            <button className="w-full text-left p-3 bg-white rounded-lg border border-gray-200 hover:border-[#d4af37] transition-colors">
              <div className="font-medium text-[#001f3f]">Practical Training Areas</div>
              <div className="text-sm text-gray-600">12-minute facilities tour</div>
            </button>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 bg-gradient-to-r from-[#d4af37] to-[#ffed4e] text-[#001f3f] py-3 rounded-xl font-semibold hover:from-[#ffed4e] hover:to-[#d4af37] transition-all duration-300 shadow-lg hover:shadow-xl">
            Start Virtual Tour
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">
            Maybe Later
          </button>
        </div>
      </div>
    </ModalWrapper>
  );

  const FacilityDetailModal = ({ facility, onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">{facility?.icon}</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">{facility?.title}</h3>
          <p className="text-gray-600 text-sm">{facility?.description}</p>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-gray-50 to-blue-50/50 p-4 rounded-xl border border-gray-200/50">
            <h4 className="font-semibold text-[#001f3f] mb-2">Facility Details</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Category:</span>
                <div className="font-medium text-[#001f3f] capitalize">{facility?.category}</div>
              </div>
              <div>
                <span className="text-gray-600">Capacity:</span>
                <div className="font-medium text-[#001f3f]">{facility?.capacity}</div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-[#001f3f] mb-3">Key Features</h4>
            <div className="space-y-2">
              {facility?.features.map((feature, index) => (
                <div key={index} className="flex items-center text-sm">
                  <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button 
            onClick={() => handleModalAction('scheduleTour')}
            className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Visit Facility
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">
            Close
          </button>
        </div>
      </div>
    </ModalWrapper>
  );

  // Render active modal
  const renderModal = () => {
    switch (activeModal) {
      case 'scheduleTour':
        return <ScheduleTourModal onClose={closeModal} />;
      case 'virtualTour':
        return <VirtualTourModal onClose={closeModal} />;
      case 'facilityDetail':
        return <FacilityDetailModal facility={modalData} onClose={closeModal} />;
      default:
        return null;
    }
  };

  // fallback image when an image fails to load
  const handleImageError = (e) => {
    e.target.src =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='18' fill='%236b7280'%3EImage+Coming+Soon%3C/text%3E%3C/svg%3E";
  };

  const handleThumbnailClick = (facilityId, img) => {
    setSelectedImages((prev) => ({
      ...prev,
      [facilityId]: img,
    }));
  };

  // Categories for filtering
  const categories = [
    { id: 'all', name: 'All Facilities', icon: '🏛️', bgColor: 'bg-gradient-to-r from-[#001f3f] to-[#0f3a6b]' },
    { id: 'academic', name: 'Academic', icon: '📚', bgColor: 'bg-gradient-to-r from-[#d4af37] to-[#ffed4e]' },
    { id: 'technology', name: 'Technology', icon: '💻', bgColor: 'bg-gradient-to-r from-[#28a745] to-[#20c997]' },
    { id: 'practical', name: 'Practical', icon: '🔧', bgColor: 'bg-gradient-to-r from-[#6f42c1] to-[#8b5cf6]' },
    { id: 'creative', name: 'Creative', icon: '🎨', bgColor: 'bg-gradient-to-r from-[#dc3545] to-[#e83e8c]' },
    { id: 'social', name: 'Social', icon: '👥', bgColor: 'bg-gradient-to-r from-[#fd7e14] to-[#fd9843]' }
  ];

  const [activeCategory, setActiveCategory] = useState('all');

  const filteredFacilities = activeCategory === 'all' 
    ? facilities 
    : facilities.filter(facility => facility.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 py-8 px-4 sm:px-6 lg:px-8 pb-24 sm:pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl mb-4 sm:mb-6 shadow-lg">
            <span className="text-2xl sm:text-3xl">🏛️</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#001f3f] mb-3 sm:mb-4">Campus Facilities</h1>
          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] mx-auto mb-4 sm:mb-6 rounded-full"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our campus features state-of-the-art facilities designed to provide
            the best learning environment and practical experience for our students.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                activeCategory === category.id
                  ? `${category.bgColor} text-white shadow-xl -translate-y-0.5`
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md hover:shadow-lg border border-gray-200'
              }`}
            >
              <span className="text-base sm:text-lg">{category.icon}</span>
              <span className="text-sm sm:text-base whitespace-nowrap">{category.name}</span>
            </button>
          ))}
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {filteredFacilities.map((facility, index) => {
            const currentImage = selectedImages[facility.id] || facility.image;

            return (
              <div
                key={facility.id}
                className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image Container */}
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  {/* Main image */}
                  <img
                    src={currentImage}
                    alt={facility.title}
                    onError={handleImageError}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />

                  {/* Thumbnail gallery */}
                  <div className="absolute bottom-4 left-4 flex space-x-2 z-10">
                    {facility.gallery.map((img, imgIndex) => (
                      <button
                        key={imgIndex}
                        type="button"
                        onClick={() => handleThumbnailClick(facility.id, img)}
                        className={`w-8 h-8 sm:w-10 sm:h-10 rounded border-2 overflow-hidden shadow-lg transition-transform duration-300 ${
                          currentImage === img
                            ? "border-[#d4af37] scale-110"
                            : "border-white hover:scale-105"
                        }`}
                        aria-label={`View ${facility.title} image ${imgIndex + 1}`}
                      >
                        <img
                          src={img}
                          alt={`${facility.title} ${imgIndex + 1}`}
                          onError={handleImageError}
                          className="w-full h-full object-cover"
                          draggable="false"
                        />
                      </button>
                    ))}
                  </div>

                  {/* Category badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-white/90 backdrop-blur-sm text-[#001f3f] px-3 py-1 rounded-full text-xs font-semibold shadow-lg capitalize">
                      {facility.category}
                    </span>
                  </div>

                  {/* Number badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-lg text-white">{facility.icon}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#001f3f] group-hover:text-[#0f3a6b] transition-colors">
                      {facility.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed text-sm sm:text-base">
                    {facility.description}
                  </p>

                  {/* Capacity */}
                  <div className="bg-gradient-to-r from-gray-50 to-blue-50/50 p-3 rounded-lg mb-4 border border-gray-200/50">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Capacity:</span>
                      <span className="font-semibold text-[#001f3f]">{facility.capacity}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-[#001f3f] flex items-center gap-2">
                      <span>✨</span>
                      Key Features
                    </h4>
                    <ul className="space-y-2">
                      {facility.features.slice(0, 3).map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-700 text-sm">
                          <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                            <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                          <span className="line-clamp-1">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {facility.features.length > 3 && (
                      <button 
                        onClick={() => handleModalAction('facilityDetail', facility)}
                        className="text-[#d4af37] hover:text-[#c19b2e] text-sm font-semibold transition-colors flex items-center gap-1 group"
                      >
                        View All Features
                        <span className="transform transition-transform group-hover:translate-x-1">→</span>
                      </button>
                    )}
                  </div>

                  {/* Action Button */}
                  <button 
                    onClick={() => handleModalAction('facilityDetail', facility)}
                    className="w-full mt-6 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm"
                  >
                    Explore Facility
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Render Active Modal */}
      {renderModal()}
    </div>
  );
};

export default CampusFacilities;