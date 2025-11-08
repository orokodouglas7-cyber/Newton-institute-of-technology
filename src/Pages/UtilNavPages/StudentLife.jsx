import React, { useState, useEffect } from 'react';
import { FaClock, FaMapMarkerAlt, FaCalendarAlt, FaChevronLeft, FaChevronRight, FaTimes, FaHeart, FaGraduationCap, FaUserFriends, FaPlay, FaPause, FaShare, FaBook, FaUsers, FaDumbbell, FaArrowRight } from 'react-icons/fa';

// Import your localassets - update these paths to match your actual image files
import academicImage from '../../assets/academic-life.jpeg';
import socialImage from '../../assets/social-life.jpeg';
import wellnessImage from '../../assets/wellness.jpeg';
import featuredPhoto from '../../assets/featured-photo.jpeg';
import academicClubsImage from '../../assets/academic-club.jpeg';
import sportsImage from '../../assets/sports.jpeg';
import artsImage from '../../assets/music.jpeg';
import galleryImage1 from '../../assets/gallery1.jpeg';
import galleryImage2 from '../../assets/gallery2.jpeg';
import galleryImage3 from '../../assets/gallery3.jpeg';
import galleryImage4 from '../../assets/gallery4.jpeg';

const StudentLife = () => {
  // State for event registration modal
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registrationForm, setRegistrationForm] = useState({
    name: '',
    email: '',
    studentId: ''
  });

  // State for photo gallery modal
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // State for active tab in daily life section
  const [activeTab, setActiveTab] = useState('academic');

  // State for mobile detection
  const [isMobile, setIsMobile] = useState(false);

  // New state for modals and interactions
  const [activeModal, setActiveModal] = useState(null);
  const [modalData, setModalData] = useState(null);
  const [favoriteEvents, setFavoriteEvents] = useState(new Set());
  const [savedStories, setSavedStories] = useState(new Set());
  const [savedResources, setSavedResources] = useState(new Set());

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Student Stories Data
  const studentStories = [
    {
      id: 1,
      title: "My First Month at Newton",
      excerpt: "Adjusting to college life and finding my community through campus activities and student organizations...",
      fullContent: "Coming from a small town, I was nervous about adjusting to life at Newton Institute. But within my first month, I found my community through the International Students Association and the Computer Science Club. The orientation week activities helped me connect with peers who shared similar interests, and the faculty mentoring program provided the academic support I needed to thrive in my coursework.",
      author: "Sarah K., Computer Science",
      date: "September 15, 2023",
      readTime: "4 min read",
      tags: ["First Year", "Community", "Adjustment"]
    },
    {
      id: 2,
      title: "Balancing Studies and Robotics Club",
      excerpt: "How I manage my time between challenging coursework and leading the robotics team to national competitions...",
      fullContent: "As a Mechanical Engineering major and president of the Robotics Club, time management has been crucial to my success. Through careful planning and utilizing campus resources like the Academic Success Center, I've maintained a 3.8 GPA while leading our team to the national robotics competition finals. The key has been integrating my academic learning with practical club projects.",
      author: "James L., Mechanical Engineering",
      date: "August 28, 2023",
      readTime: "5 min read",
      tags: ["Engineering", "Leadership", "Time Management"]
    }
  ];

  // Galleryassets using imported localassets
  const galleryImages = [
    {
      img: galleryImage1,
      title: "Student in classroom",
      desc: "Engaged learning during a lecture in our state-of-the-art classrooms with interactive technology and collaborative learning spaces.",
      category: "Academic"
    },
    {
      img: galleryImage2,
      title: "Annual admissions day",
      desc: "Prospective students exploring campus facilities and learning about our academic programs from current students and faculty.",
      category: "Campus"
    },
    {
      img: galleryImage3,
      title: "Students working together",
      desc: "Group project collaboration in the Innovation Hub, featuring modern workspaces designed for teamwork and creativity.",
      category: "Academic"
    },
    {
      img: galleryImage4,
      title: "Social gathering",
      desc: "Students enjoying campus life during our weekly social mixers that help build community and lasting friendships.",
      category: "Social"
    }
  ];

  // Modal handler function
  const handleModalAction = (modalType, data = null) => {
    setActiveModal(modalType);
    setModalData(data);
  };

  const closeAllModals = () => {
    setActiveModal(null);
    setModalData(null);
    setSelectedEvent(null);
  };

  // Handle event registration
  const handleEventRegistration = (event) => {
    setSelectedEvent(event);
  };

  const closeModal = () => {
    setSelectedEvent(null);
  };

  const handleRegistrationSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${registrationForm.name}! You've successfully registered for ${selectedEvent.title}.`);
    setRegistrationForm({ name: '', email: '', studentId: '' });
    closeModal();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setRegistrationForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Gallery navigation functions
  const openGallery = (index) => {
    setCurrentImageIndex(index);
    setGalleryOpen(true);
  };

  const closeGallery = () => {
    setGalleryOpen(false);
  };

  const navigateGallery = (direction) => {
    if (direction === 'prev') {
      setCurrentImageIndex(prev => (prev === 0 ? galleryImages.length - 1 : prev - 1));
    } else {
      setCurrentImageIndex(prev => (prev === galleryImages.length - 1 ? 0 : prev + 1));
    }
  };

  // Favorite events handler
  const toggleFavoriteEvent = (eventId) => {
    setFavoriteEvents(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(eventId)) {
        newFavorites.delete(eventId);
      } else {
        newFavorites.add(eventId);
      }
      return newFavorites;
    });
  };

  // Save story handler
  const toggleSaveStory = (storyId) => {
    setSavedStories(prev => {
      const newSaved = new Set(prev);
      if (newSaved.has(storyId)) {
        newSaved.delete(storyId);
      } else {
        newSaved.add(storyId);
      }
      return newSaved;
    });
  };

  // Save resource handler
  const toggleSaveResource = (resourceId) => {
    setSavedResources(prev => {
      const newSaved = new Set(prev);
      if (newSaved.has(resourceId)) {
        newSaved.delete(resourceId);
      } else {
        newSaved.add(resourceId);
      }
      return newSaved;
    });
  };

  // Explore section handler
  const handleExploreSection = (section) => {
    handleModalAction('exploreSection', { section });
  };

  // Quick link handler
  const handleQuickLink = (link) => {
    const linkActions = {
      "Academic Calendar": () => handleModalAction('academicCalendar'),
      "Health Services": () => handleModalAction('healthServices'),
      "Disability Resources": () => handleModalAction('disabilityResources'),
      "Financial Aid": () => handleModalAction('financialAid')
    };
    
    if (linkActions[link]) {
      linkActions[link]();
    } else {
      handleModalAction('quickLink', { link });
    }
  };

  // View all stories handler
  const handleViewAllStories = () => {
    handleModalAction('allStories');
  };

  // Join activity handler
  const handleJoinActivity = (activity) => {
    handleModalAction('joinActivity', { activity });
  };

  // Apply now handler
  const handleApplyNow = () => {
    handleModalAction('applyNow');
  };

  // View calendar handler
  const handleViewCalendar = () => {
    handleModalAction('academicCalendar');
  };

  // Visit office handler
  const handleVisitOffice = () => {
    handleModalAction('visitOffice');
  };

  // Share content handler
  const handleShareContent = (content) => {
    if (navigator.share) {
      navigator.share({
        title: content.title,
        text: content.excerpt || content.description,
        url: window.location.href
      });
    } else {
      handleModalAction('shareContent', content);
    }
  };

  // Prevent body scroll when modals are open
  useEffect(() => {
    if (selectedEvent || galleryOpen || activeModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedEvent, galleryOpen, activeModal]);

  // Enhanced Modal Component
  const ModalWrapper = ({ children, onClose, size = "md" }) => (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className={`bg-white rounded-2xl w-full max-h-[90vh] overflow-y-auto ${
          size === "lg" ? "max-w-4xl" : "max-w-md"
        } shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );

  // Modal Components
  const EventRegistrationModal = ({ event, onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6 p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">📝</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Register for Event</h3>
          <p className="text-gray-600 text-sm">{event?.title}</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe" 
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input 
              type="email" 
              placeholder="your.email@example.com" 
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Student ID</label>
            <input 
              type="text" 
              placeholder="N12345678" 
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" 
            />
          </div>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl">
            Complete Registration
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">
            Cancel
          </button>
        </div>
      </div>
    </ModalWrapper>
  );

  const ContactSupportModal = ({ onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6 p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">💬</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Contact Support</h3>
          <p className="text-gray-600 text-sm">Get help from our student services team</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
            <textarea 
              rows="4" 
              placeholder="How can we help you today?"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all"
            ></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input 
              type="email" 
              placeholder="your.email@example.com" 
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" 
            />
          </div>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl">
            Send Message
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">
            Cancel
          </button>
        </div>
      </div>
    </ModalWrapper>
  );

  const CampusTourModal = ({ onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6 p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">🏛️</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Schedule Campus Tour</h3>
          <p className="text-gray-600 text-sm">Experience our campus firsthand</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
            <input 
              type="date" 
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input 
              type="email" 
              placeholder="your.email@example.com" 
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" 
            />
          </div>
        </div>

        <div className="flex gap-3">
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

  const ExploreSectionModal = ({ data, onClose }) => (
    <ModalWrapper onClose={onClose} size="lg">
      <div className="space-y-6 p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">🔍</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Explore {data?.section}</h3>
          <p className="text-gray-600 text-sm">Discover resources and opportunities in this area</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-semibold text-[#001f3f]">Available Resources</h4>
            <ul className="space-y-3">
              {[
                "Online resource library",
                "Faculty contacts",
                "Schedule of activities",
                "Student organizations"
              ].map((resource, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-green-600 text-sm">✓</span>
                  </div>
                  <span className="text-gray-700">{resource}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-[#001f3f]">Next Steps</h4>
            <div className="space-y-3">
              <button 
                onClick={handleViewCalendar}
                className="w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300"
              >
                View Calendar
              </button>
              <button 
                onClick={() => handleModalAction('contactSupport')}
                className="w-full border-2 border-[#001f3f] text-[#001f3f] py-3 rounded-xl font-semibold hover:bg-[#001f3f] hover:text-white transition-all duration-300"
              >
                Contact Coordinator
              </button>
            </div>
          </div>
        </div>
      </div>
    </ModalWrapper>
  );

  const StudentStoryModal = ({ story, onClose }) => (
    <ModalWrapper onClose={onClose} size="lg">
      <div className="space-y-6 p-6">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-[#001f3f] mb-3">{story?.title}</h3>
          <div className="flex items-center justify-center gap-4 text-sm text-gray-600 flex-wrap">
            <span>By {story?.author}</span><span>•</span><span>{story?.date}</span><span>•</span><span>{story?.readTime}</span>
          </div>
        </div>

        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed mb-6">{story?.fullContent}</p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div className="flex gap-2">
            {story?.tags?.map((tag, index) => (
              <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                #{tag}
              </span>
            ))}
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => handleShareContent(story)}
              className="flex items-center gap-2 text-gray-600 hover:text-[#d4af37] transition-colors"
            >
              <FaShare />
              <span>Share</span>
            </button>
            <button 
              onClick={() => toggleSaveStory(story.id)}
              className="flex items-center gap-2 text-gray-600 hover:text-[#d4af37] transition-colors"
            >
              <FaHeart className={savedStories.has(story.id) ? "text-red-500" : ""} />
              <span>{savedStories.has(story.id) ? 'Saved' : 'Save Story'}</span>
            </button>
          </div>
        </div>
      </div>
    </ModalWrapper>
  );

  const AllStoriesModal = ({ onClose }) => (
    <ModalWrapper onClose={onClose} size="lg">
      <div className="space-y-6 p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">📚</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">All Student Stories</h3>
          <p className="text-gray-600 text-sm">Read inspiring stories from our student community</p>
        </div>

        <div className="space-y-4">
          {studentStories.map((story) => (
            <div key={story.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow cursor-pointer group" onClick={() => handleModalAction('studentStory', story)}>
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-semibold text-[#001f3f] group-hover:text-[#0f3a6b] transition-colors">{story.title}</h4>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSaveStory(story.id);
                  }}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <FaHeart className={savedStories.has(story.id) ? "text-red-500" : ""} />
                </button>
              </div>
              <p className="text-gray-600 text-sm mb-3">{story.excerpt}</p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>{story.author}</span>
                <span>{story.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ModalWrapper>
  );

  const JoinActivityModal = ({ data, onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6 p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">🎯</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Join {data?.activity}</h3>
          <p className="text-gray-600 text-sm">Express your interest in this campus activity</p>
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
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Why are you interested?</label>
            <textarea rows="3" placeholder="Tell us about your interest in this activity..." className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all"></textarea>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl">
            Submit Interest
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">
            Cancel
          </button>
        </div>
      </div>
    </ModalWrapper>
  );

  const ApplyNowModal = ({ onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6 p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">🎓</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Start Your Application</h3>
          <p className="text-gray-600 text-sm">Begin your journey at Newton Institute</p>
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
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Program of Interest</label>
            <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all">
              <option>Select a program</option>
              <option>Computer Science</option>
              <option>Mechanical Engineering</option>
              <option>Business Administration</option>
              <option>Psychology</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl">
            Start Application
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">
            Cancel
          </button>
        </div>
      </div>
    </ModalWrapper>
  );

  const AcademicCalendarModal = ({ onClose }) => (
    <ModalWrapper onClose={onClose} size="lg">
      <div className="space-y-6 p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">📅</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Academic Calendar</h3>
          <p className="text-gray-600 text-sm">Important dates and deadlines for the academic year</p>
        </div>

        <div className="space-y-4">
          {[
            { date: "January 15, 2024", event: "Spring Semester Begins" },
            { date: "March 10-17, 2024", event: "Spring Break" },
            { date: "May 5, 2024", event: "Final Exams Week" },
            { date: "May 15, 2024", event: "Spring Commencement" },
            { date: "August 26, 2024", event: "Fall Semester Begins" }
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 bg-gradient-to-r from-[#d4af37] to-[#ffed4e] rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-[#001f3f] font-bold text-sm">{item.date.split(' ')[0]}</span>
              </div>
              <div>
                <div className="font-semibold text-[#001f3f]">{item.event}</div>
                <div className="text-gray-600 text-sm">{item.date}</div>
              </div>
            </div>
          ))}
        </div>

        <button onClick={onClose} className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">
          Close Calendar
        </button>
      </div>
    </ModalWrapper>
  );

  const VisitOfficeModal = ({ onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6 p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">🏢</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Visit Our Office</h3>
          <p className="text-gray-600 text-sm">Student Services Building Location & Hours</p>
        </div>

        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-xl">
            <h4 className="font-semibold text-[#001f3f] mb-2">📍 Location</h4>
            <p className="text-gray-700">Student Services Building, Room 101<br />123 Campus Drive<br />Newton Institute</p>
          </div>
          
          <div className="bg-green-50 p-4 rounded-xl">
            <h4 className="font-semibold text-[#001f3f] mb-2">🕒 Hours</h4>
            <p className="text-gray-700">
              Monday-Friday: 8:00 AM - 6:00 PM<br />
              Saturday: 9:00 AM - 1:00 PM<br />
              Sunday: Closed
            </p>
          </div>

          <div className="bg-yellow-50 p-4 rounded-xl">
            <h4 className="font-semibold text-[#001f3f] mb-2">📞 Contact</h4>
            <p className="text-gray-700">
              Phone: (555) 123-4567<br />
              Email: studentservices@newton.edu
            </p>
          </div>
        </div>

        <button onClick={onClose} className="w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl">
          Got It!
        </button>
      </div>
    </ModalWrapper>
  );

  // Render active modal
  const renderModal = () => {
    switch (activeModal) {
      case 'eventRegistration':
        return <EventRegistrationModal event={modalData} onClose={closeAllModals} />;
      case 'contactSupport':
        return <ContactSupportModal onClose={closeAllModals} />;
      case 'campusTour':
        return <CampusTourModal onClose={closeAllModals} />;
      case 'exploreSection':
        return <ExploreSectionModal data={modalData} onClose={closeAllModals} />;
      case 'studentStory':
        return <StudentStoryModal story={modalData} onClose={closeAllModals} />;
      case 'allStories':
        return <AllStoriesModal onClose={closeAllModals} />;
      case 'joinActivity':
        return <JoinActivityModal data={modalData} onClose={closeAllModals} />;
      case 'applyNow':
        return <ApplyNowModal onClose={closeAllModals} />;
      case 'academicCalendar':
        return <AcademicCalendarModal onClose={closeAllModals} />;
      case 'visitOffice':
        return <VisitOfficeModal onClose={closeAllModals} />;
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
            <span className="text-2xl sm:text-3xl">🎓</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#001f3f] mb-3 sm:mb-4">Student Life</h1>
          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] mx-auto mb-4 sm:mb-6 rounded-full"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience the vibrant campus life that makes Newton Institute more than just an education
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
          {[
            { 
              id: 'academic', 
              name: 'Academic Life', 
              icon: <FaBook className="text-base sm:text-lg" />, 
              bgColor: 'bg-gradient-to-r from-[#001f3f] to-[#0f3a6b]'
            },
            { 
              id: 'social', 
              name: 'Social Life', 
              icon: <FaUsers className="text-base sm:text-lg" />,
              bgColor: 'bg-gradient-to-r from-[#d4af37] to-[#ffed4e]'
            },
            { 
              id: 'wellness', 
              name: 'Wellness', 
              icon: <FaDumbbell className="text-base sm:text-lg" />,
              bgColor: 'bg-gradient-to-r from-[#28a745] to-[#20c997]'
            }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                activeTab === tab.id
                  ? `${tab.bgColor} text-white shadow-xl -translate-y-0.5`
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md hover:shadow-lg border border-gray-200'
              }`}
            >
              {tab.icon}
              <span className="text-sm sm:text-base whitespace-nowrap">{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mb-12 sm:mb-16">
          {activeTab === 'academic' && (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <div className="overflow-hidden rounded-xl mb-4">
                    <img
                      src={academicImage}
                      alt="Students learning"
                      className="w-full h-64 object-cover rounded-xl transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                    Our academic programs combine rigorous coursework with hands-on learning experiences.
                    Students engage in research projects, collaborative learning, and internships that
                    prepare them for real-world challenges.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-semibold text-[#001f3f] mb-3 sm:mb-4">Academic Resources</h4>
                  <ul className="space-y-3 text-gray-600">
                    {[
                      "24/7 Library access with extensive digital resources",
                      "Tutoring centers for all major subjects",
                      "Faculty office hours and mentoring programs",
                      "State-of-the-art laboratories and research facilities"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-[#d4af37] mr-3 text-lg">•</span>
                        <span className="text-sm sm:text-base">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => handleExploreSection('Academic Resources')}
                    className="mt-4 flex items-center gap-2 text-[#001f3f] hover:text-[#0f3a6b] font-medium transition-colors group"
                  >
                    <span>Explore Academic Resources</span>
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'social' && (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <div className="overflow-hidden rounded-xl mb-4">
                    <img
                      src={socialImage}
                      alt="Students socializing"
                      className="w-full h-64 object-cover rounded-xl transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                    Campus life at Newton is vibrant and engaging, with numerous opportunities to
                    connect with peers through clubs, events, and social spaces. Our residential
                    communities foster lifelong friendships and networking opportunities.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-semibold text-[#001f3f] mb-3 sm:mb-4">Social Highlights</h4>
                  <ul className="space-y-3 text-gray-600">
                    {[
                      "Weekly social events and mixers",
                      "Over 100 student organizations and clubs",
                      "Cultural celebrations and heritage months",
                      "Commuter student programs and resources"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-[#d4af37] mr-3 text-lg">•</span>
                        <span className="text-sm sm:text-base">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => handleExploreSection('Social Activities')}
                    className="mt-4 flex items-center gap-2 text-[#001f3f] hover:text-[#0f3a6b] font-medium transition-colors group"
                  >
                    <span>Join Social Activities</span>
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'wellness' && (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <div className="overflow-hidden rounded-xl mb-4">
                    <img
                      src={wellnessImage}
                      alt="Student wellness"
                      className="w-full h-64 object-cover rounded-xl transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                    We prioritize the holistic well-being of our students with comprehensive
                    health services, counseling, and wellness programs. From fitness classes
                    to mindfulness workshops, we support students in maintaining balance.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-semibold text-[#001f3f] mb-3 sm:mb-4">Wellness Resources</h4>
                  <ul className="space-y-3 text-gray-600">
                    {[
                      "24/7 Counseling and psychological services",
                      "On-campus health center with medical professionals",
                      "Recreation center with fitness classes and intramural sports",
                      "Nutrition counseling and healthy dining options"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-[#d4af37] mr-3 text-lg">•</span>
                        <span className="text-sm sm:text-base">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => handleExploreSection('Wellness Services')}
                    className="mt-4 flex items-center gap-2 text-[#001f3f] hover:text-[#0f3a6b] font-medium transition-colors group"
                  >
                    <span>Access Wellness Services</span>
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Student Stories & Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
            <h3 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-4 sm:mb-6">Student Stories</h3>
            <div className="space-y-6">
              {studentStories.map((post) => (
                <div 
                  key={post.id} 
                  className="border-b border-gray-200/50 pb-4 last:border-0 last:pb-0 cursor-pointer hover:bg-gray-50 rounded-lg p-3 transition-colors group"
                  onClick={() => handleModalAction('studentStory', post)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-semibold text-[#001f3f] group-hover:text-[#0f3a6b] transition-colors">{post.title}</h4>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveStory(post.id);
                      }}
                      className="text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <FaHeart className={savedStories.has(post.id) ? "text-red-500" : ""} />
                    </button>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{post.excerpt}</p>
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-[#d4af37] font-medium">{post.author}</p>
                    <p className="text-xs text-gray-500">{post.date}</p>
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={handleViewAllStories}
              className="mt-6 flex items-center gap-2 text-[#001f3f] hover:text-[#0f3a6b] font-medium transition-colors group"
            >
              <span>Read all student stories</span>
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
            <h3 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-4 sm:mb-6">Photo of the Week</h3>
            <div
              className="relative h-64 rounded-xl overflow-hidden mb-4 cursor-pointer group"
              onClick={() => openGallery(0)}
            >
              <img
                src={featuredPhoto}
                alt="Students studying together"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white flex flex-col justify-end">
                <p className="font-semibold text-lg">Study Session</p>
                <p className="text-sm opacity-90">Photo by: Alex M.</p>
              </div>
            </div>
            <button 
              onClick={() => openGallery(0)}
              className="flex items-center gap-2 text-[#001f3f] hover:text-[#0f3a6b] font-medium transition-colors group"
            >
              <span>View Photo Gallery</span>
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Clubs, Sports & Arts */}
        <section className="py-12 sm:py-16 bg-gradient-to-b from-white to-gray-50 rounded-2xl mb-12 sm:mb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#001f3f] mb-3 sm:mb-4">Campus Activities</h2>
              <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] mx-auto mb-4 sm:mb-6 rounded-full"></div>
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Discover your passions and build lifelong connections through our diverse campus organizations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {[
                {
                  title: "Academic Clubs",
                  img: academicClubsImage,
                  description: "Join specialized groups that align with your academic interests, from engineering societies to business clubs."
                },
                {
                  title: "Sports Teams",
                  img: sportsImage,
                  description: "Competitive and recreational sports for all skill levels, including intramural leagues and fitness programs."
                },
                {
                  title: "Arts & Music",
                  img: artsImage,
                  description: "Express your creativity through music, theater, visual arts, dance, and cultural organizations."
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-xl shadow-lg h-72 hover:shadow-xl transition-all duration-500 cursor-pointer"
                  onClick={() => handleJoinActivity(item.title)}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001f3f]/90 via-transparent to-transparent flex items-end p-6">
                    <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-2xl text-white font-bold mb-1">{item.title}</h3>
                      <p className="text-white text-sm mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {item.description}
                      </p>
                      <button className="text-white font-semibold hover:underline flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        Explore {item.title.toLowerCase()}
                        <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Student Support Services */}
        <section className="mb-12 sm:mb-16">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#001f3f] mb-3 sm:mb-4">Student Support Services</h2>
            <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] mx-auto mb-4 sm:mb-6 rounded-full"></div>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive support to help you thrive academically, emotionally, and professionally
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
            {[
              {
                id: 1,
                title: "Academic Advising",
                desc: "Personalized guidance on course selection, degree planning, and academic success strategies.",
                icon: "📚",
                features: ["Major exploration", "Degree audit", "Probation support", "Graduate school planning"]
              },
              {
                id: 2,
                title: "Counseling Services",
                desc: "Confidential mental health support with licensed professionals available 24/7.",
                icon: "💬",
                features: ["Individual therapy", "Group sessions", "Crisis intervention", "Workshops on stress management"]
              },
              {
                id: 3,
                title: "Career Development",
                desc: "Resume workshops, mock interviews, and internship placement assistance.",
                icon: "💼",
                features: ["Career fairs", "Alumni networking", "Job search strategies", "Salary negotiation workshops"]
              }
            ].map((service) => (
              <div
                key={service.id}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-200/50"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="text-4xl transform group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
                  <button 
                    onClick={() => toggleSaveResource(service.id)}
                    className="text-gray-400 hover:text-[#d4af37] transition-colors"
                  >
                    <FaHeart className={savedResources.has(service.id) ? "text-red-500" : ""} />
                  </button>
                </div>
                <h3 className="text-xl font-bold text-[#001f3f] mb-3 group-hover:text-[#0f3a6b] transition-colors">{service.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{service.desc}</p>
                <div className="mb-4">
                  <h4 className="font-semibold text-[#001f3f] mb-2 text-sm">Services include:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start text-sm">
                        <span className="text-[#d4af37] mr-2 text-lg">•</span>
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button 
                  onClick={() => handleExploreSection(service.title)}
                  className="flex items-center gap-2 text-[#001f3f] hover:text-[#0f3a6b] font-medium transition-colors group text-sm"
                >
                  <span>Learn more</span>
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>

          {/* Quick Support Section */}
          <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl p-6 sm:p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Need Immediate Assistance?</h3>
                <p className="mb-6 opacity-90 text-sm sm:text-base">Our student services team is here to help you with any questions or concerns.</p>
                <div className="flex flex-wrap gap-3">
                  <button 
                    onClick={() => handleModalAction('contactSupport')}
                    className="bg-gradient-to-r from-[#ffd700] to-[#ffed4e] text-[#001f3f] px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 shadow-lg hover:shadow-xl text-sm"
                  >
                    Contact Support
                  </button>
                  <button 
                    onClick={handleVisitOffice}
                    className="border-2 border-white text-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-[#001f3f] transition-all duration-300 text-sm"
                  >
                    Visit Our Office
                  </button>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6">
                <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
                <ul className="space-y-3">
                  {[
                    { icon: FaCalendarAlt, text: "Academic Calendar" },
                    { icon: FaHeart, text: "Health Services" },
                    { icon: FaGraduationCap, text: "Disability Resources" },
                    { icon: FaUserFriends, text: "Financial Aid" }
                  ].map((item, index) => (
                    <li key={index}>
                      <button 
                        onClick={() => handleQuickLink(item.text)}
                        className="hover:underline flex items-center transition-all hover:translate-x-1 w-full text-left"
                      >
                        <item.icon className="mr-3 text-[#ffd700]" />
                        <span className="text-sm sm:text-base">{item.text}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Photo Gallery Modal */}
      {galleryOpen && (
        <div className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-4">
          <button
            onClick={closeGallery}
            className="absolute top-6 right-6 text-white text-2xl hover:text-[#ffd700] transition-colors z-10 bg-black/30 p-3 rounded-full"
          >
            <FaTimes />
          </button>

          <button
            onClick={() => navigateGallery('prev')}
            className="absolute left-6 text-white text-2xl hover:text-[#ffd700] transition-colors z-10 bg-black/30 p-4 rounded-full"
          >
            <FaChevronLeft />
          </button>

          <div className="max-w-4xl w-full">
            <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-xl">
              <img
                src={galleryImages[currentImageIndex].img}
                alt={galleryImages[currentImageIndex].title}
                className="absolute top-0 left-0 w-full h-full object-contain"
              />
            </div>
            <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white p-5 rounded-b-xl">
              <h3 className="text-xl font-bold">{galleryImages[currentImageIndex].title}</h3>
              <p className="mt-1 opacity-90">{galleryImages[currentImageIndex].desc}</p>
              <div className="text-center mt-3 text-sm opacity-80">
                {currentImageIndex + 1} / {galleryImages.length}
              </div>
            </div>
          </div>

          <button
            onClick={() => navigateGallery('next')}
            className="absolute right-6 text-white text-2xl hover:text-[#ffd700] transition-colors z-10 bg-black/30 p-4 rounded-full"
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      {/* Render Active Modal */}
      {renderModal()}
    </div>
  );
}

export default StudentLife;