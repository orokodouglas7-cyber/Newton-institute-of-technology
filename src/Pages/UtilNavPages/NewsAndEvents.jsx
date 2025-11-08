import { useState, useEffect } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = momentLocalizer(moment);

// Helper functions
const getCategoryGradient = (category) => {
  const gradients = {
    graduations: 'bg-gradient-to-br from-green-500 to-green-600',
    workshops: 'bg-gradient-to-br from-yellow-500 to-yellow-600',
    partnerships: 'bg-gradient-to-br from-purple-500 to-purple-600',
    default: 'bg-gradient-to-br from-gray-500 to-gray-600'
  };
  return gradients[category] || gradients.default;
};

const getCategoryIcon = (category) => {
  const icons = {
    graduations: '🎓',
    workshops: '💼',
    partnerships: '🤝',
    default: '📰'
  };
  return icons[category] || icons.default;
};

const getEventGradient = (category) => {
  const gradients = {
    graduations: 'bg-gradient-to-br from-green-400 to-green-600',
    workshops: 'bg-gradient-to-br from-yellow-400 to-yellow-600', 
    partnerships: 'bg-gradient-to-br from-purple-400 to-purple-600',
    default: 'bg-gradient-to-br from-blue-400 to-blue-600'
  };
  return gradients[category] || gradients.default;
};

// News Generator Function
const generateNewsUpdates = () => {
  const today = new Date(2025, 9, 20);
  const categories = ['graduations', 'workshops', 'partnerships'];
  
  const newsTemplates = {
    graduations: [
      {
        title: 'Graduation Ceremony Highlights',
        excerpt: 'Celebrating the success of our recent graduating class with outstanding results and employment outcomes.',
        fullContent: 'Our graduates have achieved remarkable success with excellent employment outcomes across various industries. The ceremony featured inspiring speeches from industry leaders and recognized exceptional student achievements.',
        status: 'Completed',
        author: 'Academic Office'
      },
      {
        title: 'Graduation Award Ceremony',
        excerpt: 'Annual graduation award ceremony recognizes outstanding student achievements and academic excellence.',
        fullContent: 'The graduation award ceremony celebrated students who demonstrated exceptional performance in academics, leadership, and community service.',
        status: 'Upcoming',
        author: 'Academic Office'
      },
      {
        title: 'Alumni Success Stories',
        excerpt: 'Inspiring stories from our graduates making significant impacts in their respective industries.',
        fullContent: 'Our alumni continue to achieve remarkable success in their professional careers across various sectors worldwide.',
        status: 'New',
        author: 'Alumni Relations'
      }
    ],
    workshops: [
      {
        title: 'Career Development Workshop Series',
        excerpt: 'Professional development workshops focusing on career planning, interview skills, and workplace readiness.',
        fullContent: 'Our career development series helps students transition from academic life to professional careers with practical skills and confidence.',
        status: 'Available',
        author: 'Career Services'
      },
      {
        title: 'Industry Skills Workshop',
        excerpt: 'Hands-on workshops covering practical skills for various industries and professional development.',
        fullContent: 'Industry experts conduct training sessions to equip students with essential professional skills for real-world scenarios.',
        status: 'New',
        author: 'Industry Relations'
      },
      {
        title: 'Technical Skills Training',
        excerpt: 'Specialized workshops focusing on technical competencies and industry-specific software tools.',
        fullContent: 'Comprehensive technical training sessions designed to enhance students proficiency with industry-standard tools.',
        status: 'Upcoming',
        author: 'Technical Department'
      }
    ],
    partnerships: [
      {
        title: 'New Industry Partnerships',
        excerpt: 'Strategic partnerships with local industries create new internship opportunities for students.',
        fullContent: 'We have established new partnerships with leading companies providing valuable hands-on experience for students.',
        status: 'Announced',
        author: 'Partnerships Office'
      },
      {
        title: 'International Education Collaboration',
        excerpt: 'New international partnerships provide global opportunities and exchange programs for students.',
        fullContent: 'These collaborations enable students to access international certifications and participate in global exchange programs.',
        status: 'New',
        author: 'International Office'
      },
      {
        title: 'Corporate Training Alliance',
        excerpt: 'Strategic alliance with corporations to provide specialized training and certification programs.',
        fullContent: 'This partnership focuses on developing customized training programs that align with industry needs.',
        status: 'Available',
        author: 'Corporate Relations'
      }
    ]
  };

  const newsUpdates = [];
  let id = 1;

  for (let i = -20; i <= 10; i += 5) {
    const newsDate = new Date(today);
    newsDate.setDate(today.getDate() + i);
    
    const category = categories[Math.floor(Math.random() * categories.length)];
    const templates = newsTemplates[category];
    const template = templates[Math.floor(Math.random() * templates.length)];
    
    const formattedDate = newsDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const isFuture = newsDate > today;
    const statusOptions = isFuture ? ['Upcoming', 'New', 'Available'] : ['Completed', 'Announced', 'Recent'];
    
    newsUpdates.push({
      id: id++,
      title: template.title,
      date: formattedDate,
      category: category,
      excerpt: template.excerpt,
      fullContent: template.fullContent,
      status: template.status || statusOptions[Math.floor(Math.random() * statusOptions.length)],
      readTime: `${Math.floor(Math.random() * 2) + 2} min read`,
      author: template.author,
      tags: [category.charAt(0).toUpperCase() + category.slice(1), 'News', 'Update']
    });
  }

  return newsUpdates.sort((a, b) => new Date(b.date) - new Date(a.date));
};

// Event Data
const events = [
  {
    id: 1,
    title: 'Renewable Energy Program Launch',
    start: new Date(2025, 10, 15, 10, 0),
    end: new Date(2025, 10, 15, 12, 0),
    category: 'partnerships',
    type: 'Partnership Launch',
    description: 'Official launch of our new Renewable Energy Technology program in partnership with leading energy companies.',
    location: 'Main Auditorium',
    audience: 'Students, Parents, Industry Partners',
    contact: 'admissions@newton.edu',
    featured: true,
    registrationInfo: 'Register online through our portal. Limited seats available for early applicants.',
    prerequisites: 'Open to all students with interest in sustainable technology'
  },
  {
    id: 2,
    title: 'Industry Certification Preparation Workshop',
    start: new Date(2025, 11, 10, 9, 0),
    end: new Date(2025, 11, 10, 17, 0),
    category: 'workshops',
    type: 'Workshop',
    description: 'Microsoft, Cisco, and AWS certification preparation workshops for registered students.',
    location: 'Computer Lab Building',
    audience: 'Registered Students',
    contact: 'certifications@newton.edu',
    featured: false,
    registrationInfo: 'Registration closes November 25th. Required documents: Student ID',
    prerequisites: 'Must complete relevant course modules'
  },
  {
    id: 3,
    title: 'Career Skills Workshop Series',
    start: new Date(2025, 10, 25, 14, 0),
    end: new Date(2025, 10, 25, 16, 0),
    category: 'workshops',
    type: 'Workshop',
    description: 'Three-part workshop series covering resume writing, interview techniques, and professional networking.',
    location: 'Career Center Room 101',
    audience: 'All Students',
    contact: 'careers@newton.edu',
    featured: true,
    registrationInfo: 'Free for all registered students. Bring your CV for personalized feedback',
    prerequisites: 'Open to all students from second year onwards'
  },
  {
    id: 4,
    title: 'December Graduation Ceremony',
    start: new Date(2025, 11, 15, 10, 0),
    end: new Date(2025, 11, 15, 13, 0),
    category: 'graduations',
    type: 'Graduation',
    description: 'Celebrate the achievements of our graduating class with award presentations and guest speaker.',
    location: 'Main Campus Grounds',
    audience: 'Graduates, Families, Staff',
    contact: 'events@newton.edu',
    featured: true,
    registrationInfo: 'Graduates must confirm attendance by December 1st',
    prerequisites: 'For graduating students who completed program requirements'
  },
  {
    id: 5,
    title: 'Tech Industry Partnership Announcement',
    start: new Date(2025, 10, 30, 11, 0),
    end: new Date(2025, 10, 30, 12, 0),
    category: 'partnerships',
    type: 'Partnership',
    description: 'Announcing new strategic partnership with leading technology companies.',
    location: 'Conference Hall',
    audience: 'Students, Faculty, Media',
    contact: 'partnerships@newton.edu',
    featured: false,
    registrationInfo: 'Open attendance. RSVP recommended',
    prerequisites: 'Open to all students and faculty members'
  },
  {
    id: 6,
    title: 'Digital Marketing Workshop',
    start: new Date(2026, 0, 12, 9, 0),
    end: new Date(2026, 0, 12, 16, 0),
    category: 'workshops',
    type: 'Workshop',
    description: 'Comprehensive Digital Marketing workshop covering social media marketing and SEO strategies.',
    location: 'Business Department',
    audience: 'Students & Professionals',
    contact: 'marketing@newton.edu',
    featured: true,
    registrationInfo: 'Early bird registration until December 28th',
    prerequisites: 'Basic computer skills required'
  }
];

// Categories Data
const categories = [
  { 
    id: 'all', 
    name: 'All Updates', 
    icon: '📰', 
    color: 'from-[#001f3f] to-[#0f3a6b]',
    bgColor: 'bg-gradient-to-r from-[#001f3f] to-[#0f3a6b]',
    description: 'View all news and events across all categories'
  },
  { 
    id: 'graduations', 
    name: 'Graduations', 
    icon: '🎓', 
    color: 'from-[#28a745] to-[#20c997]',
    bgColor: 'bg-gradient-to-r from-[#28a745] to-[#20c997]',
    description: 'Celebrate student achievements with graduation ceremonies and success stories'
  },
  { 
    id: 'workshops', 
    name: 'Workshops', 
    icon: '💼', 
    color: 'from-[#d4af37] to-[#ffed4e]',
    bgColor: 'bg-gradient-to-r from-[#d4af37] to-[#ffed4e]',
    description: 'Professional development workshops covering career skills and technical training'
  },
  { 
    id: 'partnerships', 
    name: 'Partnerships', 
    icon: '🤝', 
    color: 'from-[#6f42c1] to-[#8b5cf6]',
    bgColor: 'bg-gradient-to-r from-[#6f42c1] to-[#8b5cf6]',
    description: 'Strategic collaborations with industry leaders providing opportunities'
  }
];

// Modal Components
const ModalWrapper = ({ children, onClose }) => (
  <div 
    className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
    onClick={onClose}
  >
    <div 
      className="bg-white rounded-2xl max-w-md w-full p-6 animate-scaleIn shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </div>
  </div>
);

const RegisterInterestModal = ({ event, onClose }) => (
  <ModalWrapper onClose={onClose}>
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-white">🎯</span>
        </div>
        <h3 className="text-xl font-bold text-[#001f3f] mb-2">Register Interest</h3>
        <p className="text-gray-600 text-sm">Let us know you're interested in <span className="font-semibold">{event.title}</span></p>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
          <input type="email" placeholder="your.email@example.com" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
          <input type="text" placeholder="John Doe" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl">Submit Interest</button>
        <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">Cancel</button>
      </div>
    </div>
  </ModalWrapper>
);

const ReadFullStoryModal = ({ news, onClose }) => (
  <ModalWrapper onClose={onClose}>
    <div className="space-y-6 max-h-[70vh] overflow-y-auto">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-white">📖</span>
        </div>
        <h3 className="text-xl font-bold text-[#001f3f] mb-2">{news.title}</h3>
        <div className="flex items-center justify-center gap-4 text-sm text-gray-600 flex-wrap">
          <span>{news.date}</span><span>•</span><span>{news.readTime}</span><span>•</span><span>By {news.author}</span>
        </div>
      </div>
      
      <div className="prose prose-sm max-w-none">
        <p className="text-gray-700 leading-relaxed mb-6 text-sm">{news.fullContent}</p>
      </div>

      <div className="flex gap-3 pt-4">
        <button className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl">Save Article</button>
        <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">Close</button>
      </div>
    </div>
  </ModalWrapper>
);

const SubscribeNewsletterModal = ({ onClose }) => (
  <ModalWrapper onClose={onClose}>
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-white">📧</span>
        </div>
        <h3 className="text-xl font-bold text-[#001f3f] mb-2">Stay Updated</h3>
        <p className="text-gray-600 text-sm">Get the latest news about graduations, workshops, and partnerships.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
          <input type="email" placeholder="your.email@example.com" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
          <input type="text" placeholder="John Doe" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" />
        </div>
      </div>

      <div className="flex gap-3">
        <button className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl">Subscribe Now</button>
        <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">Maybe Later</button>
      </div>
    </div>
  </ModalWrapper>
);

const EventRegistrationModal = ({ event, onClose }) => (
  <ModalWrapper onClose={onClose}>
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-white">📝</span>
        </div>
        <h3 className="text-xl font-bold text-[#001f3f] mb-2">Register for Event</h3>
        <p className="text-gray-600 text-sm">{event.title}</p>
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
      </div>

      <div className="flex gap-3">
        <button className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl">Complete Registration</button>
        <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">Cancel</button>
      </div>
    </div>
  </ModalWrapper>
);

// Calendar Components
const CustomToolbar = (toolbar) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-3 sm:gap-4">
      <div className="flex items-center gap-2 order-2 sm:order-1">
        <button onClick={() => toolbar.onNavigate('PREV')} className="px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-all duration-200 text-sm font-medium shadow-sm hover:shadow-md">‹ Prev</button>
        <button onClick={() => toolbar.onNavigate('TODAY')} className="px-4 py-2 bg-[#001f3f] text-white rounded-xl hover:bg-[#0f3a6b] transition-all duration-200 text-sm font-medium shadow-lg hover:shadow-xl">Today</button>
        <button onClick={() => toolbar.onNavigate('NEXT')} className="px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-all duration-200 text-sm font-medium shadow-sm hover:shadow-md">Next ›</button>
      </div>
      <span className="text-lg font-bold text-[#001f3f] order-1 sm:order-2 text-center">{moment(toolbar.date).format('MMMM YYYY')}</span>
      <span className="text-sm text-gray-600 order-3 hidden sm:block bg-gray-100 px-3 py-1 rounded-full">{toolbar.events?.length || 0} events</span>
    </div>
  );
};

// Main Component
const NewsEvents = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [modalData, setModalData] = useState(null);
  const [newsUpdates, setNewsUpdates] = useState([]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    setNewsUpdates(generateNewsUpdates());
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const filteredEvents = activeCategory === 'all' ? events : events.filter(event => event.category === activeCategory);
  const filteredNews = activeCategory === 'all' ? newsUpdates : newsUpdates.filter(news => news.category === activeCategory);
  const featuredEvents = events.filter(event => event.featured);
  const featuredNews = newsUpdates.slice(0, 2);

  const eventStyleGetter = (event) => {
    const categoryColors = {
      graduations: '#28a745',
      workshops: '#d4af37',
      partnerships: '#6f42c1',
      default: '#001f3f'
    };

    return {
      style: {
        backgroundColor: categoryColors[event.category] || categoryColors.default,
        borderLeft: `4px solid ${categoryColors[event.category] || categoryColors.default}`,
        borderRadius: '8px',
        color: 'white',
        padding: '6px 8px',
        opacity: 0.95,
        fontSize: isMobile ? '11px' : '12px',
        fontWeight: '500',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      }
    };
  };

  const handleModalAction = (modalType, data = null) => {
    setActiveModal(modalType);
    setModalData(data);
  };

  const closeModal = () => {
    setActiveModal(null);
    setModalData(null);
  };

  const renderModal = () => {
    switch (activeModal) {
      case 'registerInterest':
        return <RegisterInterestModal event={modalData} onClose={closeModal} />;
      case 'readFullStory':
        return <ReadFullStoryModal news={modalData} onClose={closeModal} />;
      case 'subscribeNewsletter':
        return <SubscribeNewsletterModal onClose={closeModal} />;
      case 'eventRegistration':
        return <EventRegistrationModal event={modalData} onClose={closeModal} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 py-8 px-4 sm:px-6 lg:px-8 pb-24 sm:pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl mb-4 sm:mb-6 shadow-lg">
            <span className="text-2xl sm:text-3xl">📢</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#001f3f] mb-3 sm:mb-4">News & Events</h1>
          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] mx-auto mb-4 sm:mb-6 rounded-full"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Stay informed about graduations, workshops, and partnerships. Calendar of upcoming activities to keep students and parents updated.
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

        {/* Featured Section */}
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {/* Featured Events */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
            <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-lg flex items-center justify-center">
                <span className="text-lg">⭐</span>
              </div>
              Featured Events
            </h2>
            <div className="space-y-4">
              {featuredEvents.map(event => (
                <div 
                  key={event.id}
                  className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 border border-gray-200 hover:border-[#d4af37] transition-all duration-300 cursor-pointer hover:shadow-md group"
                  onClick={() => setSelectedEvent(event)}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-lg flex items-center justify-center shadow-md">
                      <span className="text-white text-sm font-bold">{moment(event.start).format('DD')}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[#001f3f] text-base mb-2 line-clamp-1 group-hover:text-[#0f3a6b] transition-colors">{event.title}</h3>
                      <p className="text-gray-600 text-sm mb-2 line-clamp-1">{moment(event.start).format('MMM DD • h:mm A')} • {event.location}</p>
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full font-medium">{event.type}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Latest News */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
            <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-lg flex items-center justify-center">
                <span className="text-lg text-white">📰</span>
              </div>
              Latest News
            </h2>
            <div className="space-y-4">
              {featuredNews.map(news => (
                <div key={news.id} className="border-b border-gray-200 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-start gap-4">
                    <div className={`w-16 h-16 ${getCategoryGradient(news.category)} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-2xl">{getCategoryIcon(news.category)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[#001f3f] text-base mb-2 line-clamp-2 hover:text-[#0f3a6b] transition-colors cursor-pointer" onClick={() => handleModalAction('readFullStory', news)}>
                        {news.title}
                      </h3>
                      <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
                        <span>{news.date}</span><span>•</span><span>{news.readTime}</span>
                      </div>
                      <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full font-medium">{news.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Calendar Section */}
        <section className="mb-12 sm:mb-16">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 sm:p-8 mb-6 sm:mb-8 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-[#001f3f] flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-lg flex items-center justify-center">
                  <span className="text-lg">📅</span>
                </div>
                Calendar of Upcoming Activities
              </h2>
              <div className="text-sm text-gray-600 bg-gray-100 px-4 py-2 rounded-full font-medium">{filteredEvents.length} events</div>
            </div>
            <div className="h-[500px] sm:h-[600px] rounded-xl overflow-hidden border border-gray-200">
              <Calendar
                localizer={localizer}
                events={filteredEvents}
                startAccessor="start"
                endAccessor="end"
                style={{ height: '100%' }}
                eventPropGetter={eventStyleGetter}
                components={{ toolbar: (props) => <CustomToolbar {...props} events={filteredEvents} /> }}
                onSelectEvent={setSelectedEvent}
                popup
                views={isMobile ? ['month'] : ['month', 'week', 'day']}
              />
            </div>
          </div>
        </section>

        {/* News Updates Section */}
        <section className="mb-8 sm:mb-12">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-bold text-[#001f3f] flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-lg flex items-center justify-center">
                <span className="text-sm text-white">📢</span>
              </div>
              Latest Updates
            </h2>
            <span className="text-xs sm:text-sm text-gray-600 bg-gray-100 px-2 sm:px-3 py-1 rounded-full font-medium">{filteredNews.length} items</span>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {filteredNews.map((news) => (
              <div key={news.id} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200/50 group hover:-translate-y-1">
                <div className="relative overflow-hidden">
                  <div className={`w-full h-32 ${getCategoryGradient(news.category)} flex items-center justify-center`}>
                    <span className="text-white text-4xl">{getCategoryIcon(news.category)}</span>
                  </div>
                  <div className="absolute top-2 left-2">
                    <span className="bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-medium shadow-lg">{news.status}</span>
                  </div>
                  <div className="absolute top-2 right-2">
                    <span className="bg-black/50 text-white px-2 py-1 rounded text-xs">{news.readTime}</span>
                  </div>
                </div>
                <div className="p-3 sm:p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-medium">{categories.find(cat => cat.id === news.category)?.name}</span>
                    <span className="text-xs text-gray-500">{news.date}</span>
                  </div>
                  <h3 className="font-bold text-[#001f3f] text-sm mb-2 line-clamp-2 group-hover:text-[#0f3a6b] transition-colors">{news.title}</h3>
                  <p className="text-gray-600 text-xs mb-3 line-clamp-2 leading-relaxed">{news.excerpt}</p>
                  <button onClick={() => handleModalAction('readFullStory', news)} className="text-[#d4af37] font-semibold hover:text-[#c19b2e] transition-colors flex items-center gap-1 text-xs group">
                    Read Full Story<span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredNews.length === 0 && (
            <div className="text-center py-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50">
              <div className="text-4xl mb-3">📭</div>
              <h3 className="text-lg font-bold text-[#001f3f] mb-2">No Updates Available</h3>
              <p className="text-gray-600 text-sm">Check back later for new announcements.</p>
            </div>
          )}
        </section>

        {/* Quick Stats */}
        <section className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl p-4 sm:p-6 text-white mb-6 sm:mb-8 shadow-xl hover:shadow-2xl transition-all duration-300">
          <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-center">Stay Connected</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-center">
            {[
              { number: events.length, label: 'Upcoming Events', icon: '📅' },
              { number: newsUpdates.length, label: 'Recent Updates', icon: '📰' },
              { number: '6+', label: 'Workshops', icon: '💼' },
              { number: '4+', label: 'Partnerships', icon: '🤝' }
            ].map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div className="text-xl sm:text-2xl mb-1 sm:mb-2">{stat.icon}</div>
                <div className="text-lg sm:text-xl font-bold mb-1">{stat.number}</div>
                <div className="text-xs sm:text-sm opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter Subscription */}
        <section className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 p-4 sm:p-6 text-center hover:shadow-2xl transition-all duration-300">
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl mb-3 shadow-lg">
              <span className="text-lg sm:text-xl">✉️</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#001f3f] mb-2">Never Miss an Update</h2>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">Subscribe for updates on graduations, workshops, and partnerships.</p>
            <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input type="email" placeholder="Enter your email" className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all text-sm" />
              <button onClick={() => handleModalAction('subscribeNewsletter')} className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl text-sm">Subscribe</button>
            </div>
            <p className="text-xs text-gray-500 mt-3">We respect your privacy. Unsubscribe at any time.</p>
          </div>
        </section>

        {/* Event Details Modal */}
        {selectedEvent && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3 sm:p-4 backdrop-blur-sm" onClick={() => setSelectedEvent(null)}>
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slideUp shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="p-4 sm:p-5">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg sm:text-xl font-bold text-[#001f3f] pr-4">{selectedEvent.title}</h3>
                  <button onClick={() => setSelectedEvent(null)} className="flex-shrink-0 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors">✕</button>
                </div>
                
                <div className="grid lg:grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-4">
                    <div className={`w-full h-40 ${getEventGradient(selectedEvent.category)} rounded-xl flex items-center justify-center`}>
                      <span className="text-white text-4xl">{getCategoryIcon(selectedEvent.category)}</span>
                    </div>
                    <div className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-3 border border-gray-200">
                      <h4 className="font-semibold text-[#001f3f] mb-2 text-sm flex items-center gap-2"><span>📖</span>Description</h4>
                      <p className="text-gray-700 text-xs leading-relaxed">{selectedEvent.description}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-3 border border-blue-200">
                      <h4 className="font-semibold text-[#001f3f] mb-2 text-sm flex items-center gap-2"><span>📋</span>Event Details</h4>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="text-[#d4af37]">📅</span>
                          <div>
                            <div className="font-medium">{moment(selectedEvent.start).format('dddd, MMMM Do')}</div>
                            <div className="text-gray-600">{moment(selectedEvent.start).format('h:mm A')} - {moment(selectedEvent.end).format('h:mm A')}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2"><span className="text-[#d4af37]">📍</span><div className="font-medium">{selectedEvent.location}</div></div>
                        <div className="flex items-center gap-2"><span className="text-[#d4af37]">👥</span><div className="font-medium">{selectedEvent.audience}</div></div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <button onClick={() => handleModalAction('eventRegistration', selectedEvent)} className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-2.5 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl text-sm">Register</button>
                      <button onClick={() => handleModalAction('registerInterest', selectedEvent)} className="flex-1 bg-[#d4af37] text-[#001f3f] py-2.5 rounded-xl font-semibold hover:bg-[#ffed4e] transition-all duration-300 shadow-lg hover:shadow-xl text-sm">Interested</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Render Active Modal */}
        {renderModal()}
      </div>
    </div>
  );
};

export default NewsEvents;