import { useState, useEffect } from 'react';
import { FaSearch, FaUsers, FaCalendarAlt, FaEnvelope, FaMoneyBillWave, FaArrowRight, FaGraduationCap, FaShieldAlt, FaGlobe, FaHeart, FaLightbulb, FaCode, FaFirstAid, FaTimes, FaChevronDown, FaChevronUp } from 'react-icons/fa';

const ClubsAndSocieties = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedClub, setSelectedClub] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobile, setIsMobile] = useState(false);
  const [showCategories, setShowCategories] = useState(false);

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      setShowCategories(window.innerWidth >= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Club categories with icons
  const categories = [
    { id: 'all', name: 'All Clubs', icon: <FaUsers className="mr-2" />, color: 'from-[#001f3f] to-[#0f3a6b]' },
    { id: 'ict', name: 'ICT Club', icon: <FaCode className="mr-2" />, color: 'from-[#001f3f] to-[#1e4a7a]' },
    { id: 'safety', name: 'Safety Club', icon: <FaShieldAlt className="mr-2" />, color: 'from-[#d4af37] to-[#ffed4e]' },
    { id: 'language', name: 'French Club', icon: <FaGlobe className="mr-2" />, color: 'from-[#001f3f] to-[#0f3a6b]' }
  ];

  // Updated club data
  const clubs = [
    {
      id: 1,
      name: 'ICT Club',
      category: 'ict',
      logo: 'https://cdn-icons-png.flaticon.com/512/2452/2452490.png',
      description: 'Advancing innovation, coding, and networking among students. Join us to develop tech skills and work on innovative projects.',
      members: 120,
      president: 'Sarah TechLead',
      email: 'ictclub@newton.edu',
      fees: 'Free',
      meeting: 'Every Wednesday, 4 PM',
      events: [
        { id: 1, title: 'Annual Hackathon & Innovation Challenge', date: 'Nov 15, 2023', location: 'Computer Lab Building' },
        { id: 2, title: 'Networking Workshop with Industry Professionals', date: 'Dec 5, 2023', location: 'Tech Innovation Center' },
        { id: 3, title: 'Coding Bootcamp Series', date: 'Oct 25, 2023', location: 'Room 301' }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      ],
      focusAreas: ['Coding & Programming', 'Technology Innovation', 'Professional Networking', 'Project Development'],
      gradient: 'bg-gradient-to-r from-blue-600 to-indigo-700'
    },
    {
      id: 2,
      name: 'Safety Club',
      category: 'safety',
      logo: 'https://cdn-icons-png.flaticon.com/512/869/869636.png',
      description: 'Promoting health, safety, and discipline within the campus. Creating a secure and responsible campus environment for all students.',
      members: 85,
      president: 'David SafetyOfficer',
      email: 'safetyclub@newton.edu',
      fees: 'Free',
      meeting: 'Every Monday, 3 PM',
      events: [
        { id: 1, title: 'Campus Safety Awareness Week', date: 'Oct 20, 2023', location: 'Main Auditorium' },
        { id: 2, title: 'First Aid & Emergency Response Training', date: 'Nov 8, 2023', location: 'Health Center' },
        { id: 3, title: 'Discipline & Leadership Workshop', date: 'Dec 12, 2023', location: 'Student Center' }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      ],
      focusAreas: ['Health & Wellness', 'Campus Safety', 'Discipline', 'Emergency Response', 'Leadership'],
      gradient: 'bg-gradient-to-r from-green-600 to-emerald-700'
    },
    {
      id: 3,
      name: 'French Club',
      category: 'language',
      logo: 'https://cdn-icons-png.flaticon.com/512/323/323325.png',
      description: 'Introducing students to global cultures and languages, opening international opportunities through French language and cultural exchange.',
      members: 65,
      president: 'Marie FrenchAmbassador',
      email: 'frenchclub@newton.edu',
      fees: 'KSH 300 per semester',
      meeting: 'Every Thursday, 5 PM',
      events: [
        { id: 1, title: 'French Cultural Festival & Food Tasting', date: 'Nov 18, 2023', location: 'International Center' },
        { id: 2, title: 'Language Exchange with Native Speakers', date: 'Oct 30, 2023', location: 'Language Lab' },
        { id: 3, title: 'Study Abroad Opportunities Seminar', date: 'Dec 7, 2023', location: 'Conference Room A' }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      ],
      focusAreas: ['French Language', 'Cultural Exchange', 'International Opportunities', 'Global Awareness'],
      gradient: 'bg-gradient-to-r from-purple-600 to-violet-700'
    }
  ];

  // Filter clubs based on category and search term
  const filteredClubs = clubs.filter(club => {
    const matchesCategory = activeCategory === 'all' || club.category === activeCategory;
    const matchesSearch = club.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          club.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setSelectedClub(null);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 py-8 px-4 sm:px-6 lg:px-8 pb-24 sm:pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl mb-4 sm:mb-6 shadow-lg">
            <FaUsers className="text-[#001f3f] text-2xl sm:text-3xl" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#001f3f] mb-3 sm:mb-4">Clubs & Societies</h1>
          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] mx-auto mb-4 sm:mb-6 rounded-full"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join our vibrant community of student organizations. Each club serves to enrich student life and foster leadership.
          </p>
        </div>

        {/* Introduction Section */}
        <section className="mb-8 sm:mb-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8 transition-all duration-300 hover:shadow-xl">
            <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-4 sm:mb-6">Why Join a Club?</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              <div className="space-y-4 sm:space-y-6">
                <p className="text-gray-700 leading-relaxed sm:leading-loose text-sm sm:text-base">
                  At Newton Institute, we believe that learning extends beyond the classroom. Our clubs provide students 
                  with opportunities to develop leadership skills, pursue passions, make new friends, and create 
                  lasting memories while enriching student life.
                </p>
                <p className="text-gray-700 leading-relaxed sm:leading-loose text-sm sm:text-base">
                  Each club is designed to foster specific skills and values - from technological innovation and 
                  campus safety to global cultural awareness - preparing students for success in their academic 
                  and professional journeys.
                </p>
              </div>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-5 sm:p-6 border border-blue-100">
                <h3 className="text-lg sm:text-xl font-semibold text-[#001f3f] mb-3 sm:mb-4 flex items-center">
                  <FaUsers className="mr-2 text-[#ffd700]" />
                  Leadership Development
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  {[
                    'Develop leadership and teamwork skills',
                    'Enhance your resume with extracurricular activities',
                    'Build professional networks and connections',
                    'Gain practical experience in your field of interest',
                    'Create positive impact on campus community'
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-[#ffd700] mr-2 mt-1 flex-shrink-0">•</span>
                      <span className="text-gray-700 text-sm sm:text-base">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Club Directory Section */}
        <section className="mb-8 sm:mb-12">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 sm:mb-8 gap-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f]">Club Directory</h2>
            
            {/* Search Box */}
            <div className="relative w-full lg:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search clubs..."
                className="block w-full pl-10 pr-3 py-2 sm:py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ffd700] focus:border-transparent transition-all text-sm sm:text-base bg-white hover:border-gray-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Category Filters - Mobile Collapsible */}
          <div className="mb-6 sm:mb-8">
            {isMobile ? (
              <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200/50 overflow-hidden shadow-lg">
                <button
                  onClick={() => setShowCategories(!showCategories)}
                  className="w-full px-4 py-3 flex items-center justify-between text-left font-medium text-[#001f3f] bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <span>Categories</span>
                  {showCategories ? <FaChevronUp className="text-gray-500" /> : <FaChevronDown className="text-gray-500" />}
                </button>
                {showCategories && (
                  <div className="p-3 bg-white border-t border-gray-200">
                    <div className="grid grid-cols-2 gap-2">
                      {categories.map(category => (
                        <button
                          key={category.id}
                          onClick={() => {
                            setActiveCategory(category.id);
                            setShowCategories(false);
                          }}
                          className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center ${
                            activeCategory === category.id
                              ? `bg-gradient-to-r ${category.color} text-white shadow-lg -translate-y-0.5`
                              : 'bg-gray-100 text-[#001f3f] hover:bg-gray-200 border border-gray-200'
                          }`}
                        >
                          {category.icon}
                          <span className="truncate">{category.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center ${
                      activeCategory === category.id
                        ? `bg-gradient-to-r ${category.color} text-white shadow-lg -translate-y-0.5`
                        : 'bg-white text-[#001f3f] hover:bg-gray-50 border border-gray-200 hover:shadow-md'
                    }`}
                  >
                    {category.icon}
                    {category.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Clubs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {filteredClubs.map(club => (
              <div 
                key={club.id} 
                className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl cursor-pointer transform hover:-translate-y-1 border border-gray-200/50 group"
                onClick={() => setSelectedClub(club)}
              >
                <div className={`${club.gradient} p-5 sm:p-6 text-white relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="relative flex items-start mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 mr-3 sm:mr-4 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                      <img src={club.logo} alt={club.name} className="w-6 h-6 sm:w-8 sm:h-8 filter brightness-0 invert" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg sm:text-xl font-bold truncate drop-shadow-md">{club.name}</h3>
                      <span className="inline-block px-2 py-1 bg-white/20 text-white text-xs font-medium rounded-full mt-1 backdrop-blur-sm">
                        {club.category.charAt(0).toUpperCase() + club.category.slice(1)} Club
                      </span>
                    </div>
                  </div>
                  <p className="text-blue-100 text-sm sm:text-base mb-4 line-clamp-2 relative">{club.description}</p>
                </div>
                
                <div className="p-4 sm:p-6">
                  {/* Focus Areas */}
                  <div className="mb-4">
                    <h4 className="text-xs sm:text-sm font-medium text-gray-700 mb-2">Focus Areas:</h4>
                    <div className="flex flex-wrap gap-1">
                      {club.focusAreas.slice(0, 3).map((area, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full truncate max-w-[120px] sm:max-w-none shadow-sm">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500">
                    <div className="flex items-center">
                      <FaUsers className="mr-1 flex-shrink-0" />
                      <span>{club.members} members</span>
                    </div>
                    <div className="flex items-center">
                      <FaCalendarAlt className="mr-1 flex-shrink-0" />
                      <span>{club.events.length} events</span>
                    </div>
                  </div>
                </div>
                
                {/* Upcoming Events Preview */}
                <div className="bg-gray-50 px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200">
                  <h4 className="text-xs sm:text-sm font-medium text-gray-700 mb-2">Upcoming Events</h4>
                  <ul className="space-y-1">
                    {club.events.slice(0, 2).map(event => (
                      <li key={event.id} className="text-xs text-gray-600 flex justify-between items-start">
                        <span className="truncate flex-1 mr-2">{event.title}</span>
                        <span className="text-gray-500 flex-shrink-0 text-xs">{event.date}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {filteredClubs.length === 0 && (
            <div className="text-center py-12 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-[#001f3f] mb-3">No Clubs Found</h3>
              <p className="text-gray-600 mb-6">No clubs found matching your search criteria.</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white px-6 py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>

        {/* Membership Info Section */}
        <section className="mb-8 sm:mb-12">
          <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl">
            <div className="p-6 sm:p-8 md:p-12 text-white">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6">How to Join a Club</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-8">
                {[
                  { step: '1', title: 'Explore Clubs', description: 'Browse our three specialized clubs and find your perfect match.' },
                  { step: '2', title: 'Attend Meetings', description: 'Visit club meetings or events to experience the club culture.' },
                  { step: '3', title: 'Register', description: 'Complete registration with the club president or leadership team.' }
                ].map((item, index) => (
                  <div key={index} className="bg-white/10 p-4 sm:p-6 rounded-xl transition-all duration-300 hover:bg-white/20 hover:transform hover:-translate-y-1 backdrop-blur-sm">
                    <div className="text-2xl sm:text-3xl font-bold text-[#ffd700] mb-2">{item.step}</div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">{item.title}</h3>
                    <p className="text-blue-100 text-sm sm:text-base">{item.description}</p>
                  </div>
                ))}
              </div>
              
              <div className="bg-white/10 p-4 sm:p-6 rounded-xl transition-all duration-300 hover:bg-white/20 backdrop-blur-sm">
                <h3 className="text-lg sm:text-xl font-semibold mb-3 flex items-center">
                  <FaMoneyBillWave className="mr-2 text-[#ffd700]" />
                  Membership Information
                </h3>
                <p className="text-blue-100 text-sm sm:text-base">
                  Most clubs are free to join! The French Club charges a nominal KSH 300 per semester fee to cover 
                  cultural materials and event expenses. All clubs focus on enriching student life and fostering leadership development.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Club Detail Modal */}
        {selectedClub && (
          <div 
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3 sm:p-4 backdrop-blur-sm"
            onClick={() => setSelectedClub(null)}
          >
            <div 
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scaleIn shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 sm:p-6">
                <div className="flex justify-between items-start mb-4 sm:mb-6">
                  <div className="flex items-start min-w-0 flex-1">
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 mr-3 sm:mr-4 ${selectedClub.gradient} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                      <img src={selectedClub.logo} alt={selectedClub.name} className="w-6 h-6 sm:w-10 sm:h-10 filter brightness-0 invert" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] truncate">{selectedClub.name}</h2>
                      <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full mt-1 shadow-sm">
                        {selectedClub.category.charAt(0).toUpperCase() + selectedClub.category.slice(1)} Club
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedClub(null)}
                    className="flex-shrink-0 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ml-2"
                  >
                    <FaTimes className="w-4 h-4 text-gray-600" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-[#001f3f] mb-3">About</h3>
                      <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{selectedClub.description}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-md font-semibold text-[#001f3f] mb-2">Focus Areas:</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedClub.focusAreas.map((area, index) => (
                          <span key={index} className="px-3 py-1.5 bg-blue-100 text-blue-800 text-sm rounded-full shadow-sm">
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="space-y-3 sm:space-y-4">
                      {[
                        { icon: FaUsers, label: 'Members', value: `${selectedClub.members} students` },
                        { icon: FaEnvelope, label: 'Contact', value: `${selectedClub.president} (President)`, email: selectedClub.email },
                        { icon: FaMoneyBillWave, label: 'Membership Fee', value: selectedClub.fees },
                        { icon: FaCalendarAlt, label: 'Meeting Time', value: selectedClub.meeting }
                      ].map((item, index) => (
                        <div key={index} className="flex items-start">
                          <item.icon className="text-indigo-600 mr-3 mt-0.5 flex-shrink-0" />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm text-gray-500">{item.label}</p>
                            <p className="font-medium text-sm sm:text-base">{item.value}</p>
                            {item.email && <p className="text-indigo-600 text-sm sm:text-base">{item.email}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-[#001f3f] mb-3">Upcoming Events</h3>
                      <div className="space-y-3">
                        {selectedClub.events.map(event => (
                          <div key={event.id} className="bg-gray-50 p-3 sm:p-4 rounded-lg transition-all duration-300 hover:bg-gray-100 border border-gray-200">
                            <h4 className="font-medium text-[#001f3f] text-sm sm:text-base">{event.title}</h4>
                            <div className="flex items-center text-sm text-gray-500 mt-1">
                              <FaCalendarAlt className="mr-2 flex-shrink-0" />
                              <span>{event.date}</span>
                            </div>
                            <div className="text-xs sm:text-sm text-gray-500 mt-1">
                              {event.location}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-[#001f3f] mb-3">Photo Gallery</h3>
                      <div className="grid grid-cols-2 gap-2 sm:gap-3">
                        {selectedClub.gallery.map((img, index) => (
                          <img
                            key={index}
                            src={img}
                            alt={`${selectedClub.name} activity ${index + 1}`}
                            className="w-full h-20 sm:h-24 object-cover rounded-lg transition-all duration-300 hover:opacity-90 cursor-pointer shadow-sm hover:shadow-md"
                            onClick={() => window.open(img, '_blank')}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row justify-end gap-3">
                  <button 
                    className="flex items-center justify-center px-4 sm:px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-300 transform hover:-translate-y-0.5 text-sm sm:text-base font-medium shadow-lg hover:shadow-xl"
                    onClick={() => setSelectedClub(null)}
                  >
                    Close
                  </button>
                  <button className="flex items-center justify-center px-4 sm:px-6 py-2.5 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white rounded-xl hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 transform hover:-translate-y-0.5 text-sm sm:text-base font-medium shadow-lg hover:shadow-xl">
                    Join This Club
                    <FaArrowRight className="ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClubsAndSocieties;