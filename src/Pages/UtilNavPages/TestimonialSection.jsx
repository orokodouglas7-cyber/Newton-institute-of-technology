import React, { useState, useEffect, useMemo } from 'react';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaPlay, FaPause, FaUserGraduate, FaBriefcase, FaVideo, FaStar, FaShare, FaHeart } from 'react-icons/fa';

const TestimonialSection = () => {
  const [activeTab, setActiveTab] = useState('students');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [modalData, setModalData] = useState(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Testimonials data - Updated to match program details
  const testimonials = useMemo(() => ({
    students: [
      {
        id: 1,
        name: 'Sarah Mwangi',
        role: 'Full Stack Development Student',
        quote: 'The Full Stack Software Development program transformed me from a beginner to a professional developer. The hands-on projects with modern technologies like React, Node.js, and cloud deployment gave me the confidence to build real-world applications.',
        image: 'https://images.unsplash.com/photo-1551836026-d5c88ac5d6e3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGFmcmljYW4lMjB3b21hbiUyMGNvbXB1dGVyfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60',
        video: 'https://example.com/video1',
        rating: 5,
        program: 'Full Stack Software Development',
        year: '2024',
        achievements: [
          'Built 10+ full-stack applications using MERN stack',
          'Mastered cloud deployment with AWS and Docker',
          'Secured internship at tech startup during program',
          'Contributed to open-source projects on GitHub'
        ],
        transformation: 'From beginner coder to Full Stack Developer'
      },
      {
        id: 2,
        name: 'David Ochieng',
        role: 'Cybersecurity Student',
        quote: 'The Cybersecurity program provided me with practical skills in ethical hacking and network defense. The hands-on labs and real-world security scenarios prepared me for industry certifications and immediate job placement.',
        image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWZyaWNhbiUyMG1hbiUyMGNvZGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60',
        video: 'https://example.com/video2',
        rating: 5,
        program: 'Cybersecurity Program',
        year: '2024',
        achievements: [
          'Completed 50+ security labs and exercises',
          'Certified in ethical hacking techniques',
          'Identified vulnerabilities in test systems',
          'Developed comprehensive security assessment reports'
        ],
        globalReady: 'Ready for international cybersecurity roles'
      },
      {
        id: 3,
        name: 'Grace Akinyi',
        role: 'Beauty Therapy Student',
        quote: 'The Beauty Therapy program gave me professional skills in skincare, facials, and holistic wellness. The industry-standard equipment and practical training prepared me to work in high-end spa environments immediately after graduation.',
        image: 'https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGFmcmljYW4lMjB3b21hbiUyMHNwYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60',
        video: 'https://example.com/video3',
        rating: 5,
        program: 'Beauty Therapy Program',
        year: '2024',
        achievements: [
          'Mastered professional facial treatments',
          'Certified in body massage techniques',
          'Developed client consultation skills',
          'Built portfolio of satisfied clients'
        ],
        transformation: 'From beauty enthusiast to professional therapist'
      },
      {
        id: 4,
        name: 'Michael Kamau',
        role: 'Heavy Equipment Operator Student',
        quote: 'The Heavy Equipment Operator program provided hands-on training with excavators, graders, and bulldozers. The safety-focused approach and industry-experienced instructors gave me the confidence to operate complex machinery safely and efficiently.',
        image: 'https://images.unsplash.com/photo-1567690346813-458a49c6d3a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGFmcmljYW4lMjBkcml2ZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60',
        video: 'https://example.com/video4',
        rating: 5,
        program: 'Heavy Equipment Operator Program',
        year: '2024',
        achievements: [
          'Certified on 4 types of heavy machinery',
          'Perfect safety record during training',
          'Completed complex earthmoving projects',
          'Ready for immediate site deployment'
        ],
        licensing: 'Multiple equipment operation certifications achieved'
      }
    ],
    alumni: [
      {
        id: 1,
        name: 'Sarah Mwangi',
        role: 'Full Stack Developer',
        company: 'Tech Innovations Ltd',
        quote: 'My Full Stack Development training at Newton Institute launched my career. Within 3 months of graduation, I was building scalable web applications for international clients using the modern tech stack I mastered in the program.',
        image: 'https://images.unsplash.com/photo-1551836026-d5c88ac5d6e3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGFmcmljYW4lMjB3b21hbiUyMGNvbXB1dGVyfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60',
        year: 'Class of 2023',
        achievements: [
          'Promoted to Senior Developer within 1 year',
          'Leading team of 4 junior developers',
          'Built applications serving 10,000+ users',
          'Reduced application load time by 60%'
        ],
        currentRole: 'Senior Full Stack Developer',
        impact: 'Building digital solutions for East African market'
      },
      {
        id: 2,
        name: 'David Ochieng',
        role: 'Security Analyst',
        company: 'Secure Systems Africa',
        quote: 'The Cybersecurity program prepared me for real-world security challenges. I now protect critical infrastructure and train other security professionals, using the ethical hacking and risk assessment skills I developed at Newton Institute.',
        image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWZyaWNhbiUyMG1hbiUyMGNvZGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60',
        year: 'Class of 2023',
        achievements: [
          'Prevented 50+ security breaches',
          'Trained 20+ security team members',
          'Implemented company-wide security protocols',
          'Reduced security incidents by 85%'
        ],
        currentRole: 'Lead Security Analyst',
        impact: 'Protecting digital assets across multiple organizations'
      },
      {
        id: 3,
        name: 'Grace Akinyi',
        role: 'Senior Beauty Therapist',
        company: 'Luxury Spa & Wellness',
        quote: 'The Beauty Therapy program gave me the skills to build a successful career in the wellness industry. I now manage a team of therapists and have developed specialized treatment protocols that attract high-end clients.',
        image: 'https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGFmcmljYW4lMjB3b21hbiUyMHNwYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60',
        year: 'Class of 2023',
        achievements: [
          'Increased spa revenue by 40%',
          'Developed 5 signature treatments',
          'Mentored 8 junior therapists',
          'Featured in wellness magazine'
        ],
        currentRole: 'Senior Beauty Therapist & Trainer',
        impact: 'Elevating spa industry standards in the region'
      },
      {
        id: 4,
        name: 'Michael Kamau',
        role: 'Plant Operations Supervisor',
        company: 'Construction Masters Ltd',
        quote: 'The Heavy Equipment Operator program was the foundation of my career growth. From operating single machines to now supervising multiple sites, the comprehensive training prepared me for leadership in the construction industry.',
        image: 'https://images.unsplash.com/photo-1567690346813-458a49c6d3a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGFmcmljYW4lMjBkcml2ZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60',
        year: 'Class of 2023',
        achievements: [
          'Supervising 15+ equipment operators',
          'Completed 3 major infrastructure projects',
          'Zero safety incidents under supervision',
          'Reduced project completion time by 25%'
        ],
        currentRole: 'Plant Operations Supervisor',
        impact: 'Contributing to national infrastructure development'
      },
      {
        id: 5,
        name: 'Linda Wambui',
        role: 'Mobile App Developer',
        company: 'Digital Solutions Inc',
        quote: 'The Mobile Application Development program taught me cross-platform development with React Native and Flutter. I now build apps used by thousands across Africa, solving real problems with technology.',
        image: 'https://images.unsplash.com/photo-1556655848-f3a79cc6d4a7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGFmcmljYW4lMjB3b21hbiUyMHRlY2h8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60',
        year: 'Class of 2023',
        achievements: [
          'Developed 3 successful mobile apps',
          'Apps downloaded 50,000+ times',
          'Featured in tech innovation awards',
          'Mentoring aspiring female developers'
        ],
        currentRole: 'Lead Mobile App Developer',
        impact: 'Creating mobile solutions for African challenges'
      },
      {
        id: 6,
        name: 'James Mutiso',
        role: 'Data Scientist',
        company: 'Analytics Pro',
        quote: 'The Data Science program transformed raw data into career opportunities. Using Python, machine learning, and data visualization skills from Newton Institute, I now help businesses make data-driven decisions that drive growth.',
        image: 'https://images.unsplash.com/photo-1536922246289-88c42f957773?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGFmcmljYW4lMjBtYW4lMjB0ZWNofGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60',
        year: 'Class of 2023',
        achievements: [
          'Built predictive models with 95% accuracy',
          'Increased client revenue by 30% through insights',
          'Published research on African data trends',
          'Leading data team of 5 analysts'
        ],
        currentRole: 'Senior Data Scientist',
        impact: 'Driving data-informed business strategies across industries'
      }
    ]
  }), []);

  // Auto-rotate testimonials
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTestimonial((prev) =>
          (prev + 1) % testimonials[activeTab].length
        );
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, activeTab, testimonials]);

  const handlePrev = () => {
    setIsPlaying(false);
    setCurrentTestimonial((prev) =>
      prev === 0 ? testimonials[activeTab].length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setIsPlaying(false);
    setCurrentTestimonial((prev) =>
      (prev + 1) % testimonials[activeTab].length
    );
  };

  // Modal handler function
  const handleModalAction = (modalType, data = null) => {
    setActiveModal(modalType);
    setModalData(data);
  };

  const closeModal = () => {
    setActiveModal(null);
    setModalData(null);
  };

  // Enhanced Modal Components
  const ModalWrapper = ({ children, onClose, size = "md" }) => (
    <div 
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className={`bg-white rounded-2xl w-full max-h-[90vh] overflow-y-auto animate-slideUp ${
          size === "lg" ? "max-w-2xl" : "max-w-md"
        } shadow-2xl border border-gray-100`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );

  const VideoTestimonialModal = ({ testimonial, onClose }) => (
    <ModalWrapper onClose={onClose} size="lg">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-xl flex items-center justify-center">
              <FaVideo className="text-white text-lg" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#001f3f]">Watch Success Story</h3>
              <p className="text-gray-600 text-sm">{testimonial?.name} - {testimonial?.role}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            ×
          </button>
        </div>

        <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-700 rounded-xl flex items-center justify-center relative overflow-hidden">
          <div className="text-center text-white">
            <div className="text-5xl mb-4">🎬</div>
            <p className="text-lg font-semibold mb-2">Video Coming Soon</p>
            <p className="text-gray-300 text-sm">
              {testimonial?.name}'s inspiring journey from Newton to success
            </p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button 
            onClick={() => handleModalAction('shareStory')}
            className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
          >
            <FaShare className="text-sm" />
            <span>Share Your Story</span>
          </button>
          <button 
            onClick={onClose}
            className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300"
          >
            Close
          </button>
        </div>
      </div>
    </ModalWrapper>
  );

  const SuccessStoryModal = ({ testimonial, onClose }) => (
    <ModalWrapper onClose={onClose} size="lg">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-[#d4af37] to-[#ffed4e] rounded-xl flex items-center justify-center">
              <FaHeart className="text-white text-lg" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#001f3f]">Success Story</h3>
              <p className="text-gray-600 text-sm">{testimonial?.name}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
            <img
              src={testimonial?.image}
              alt={testimonial?.name}
              className="w-16 h-16 rounded-xl object-cover border-2 border-[#d4af37] shadow-md"
            />
            <div className="flex-1">
              <h4 className="font-bold text-[#001f3f] text-lg">{testimonial?.name}</h4>
              <p className="text-gray-600">{testimonial?.role}</p>
              {testimonial?.company && (
                <p className="text-gray-500 text-sm">{testimonial?.company}</p>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-100">
            <h4 className="font-semibold text-[#001f3f] mb-3 flex items-center">
              <FaQuoteLeft className="text-[#d4af37] mr-2" />
              Journey & Impact
            </h4>
            <p className="text-gray-700 leading-relaxed mb-3">{testimonial?.quote}</p>
            
            <div className="space-y-2">
              {testimonial?.currentRole && (
                <div className="flex items-center text-sm">
                  <span className="text-gray-600 font-medium w-24">Current Role:</span>
                  <span className="text-[#001f3f] font-semibold">{testimonial.currentRole}</span>
                </div>
              )}
              {testimonial?.impact && (
                <div className="flex items-center text-sm">
                  <span className="text-gray-600 font-medium w-24">Impact:</span>
                  <span className="text-[#001f3f] font-semibold">{testimonial.impact}</span>
                </div>
              )}
            </div>
          </div>

          {/* Special Highlights */}
          <div className="grid gap-3">
            {testimonial?.transformation && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center">
                    <span className="text-yellow-600 text-sm">✨</span>
                  </div>
                  <span className="text-sm font-semibold text-yellow-800">Transformation:</span>
                </div>
                <p className="text-yellow-700 text-sm mt-1">{testimonial.transformation}</p>
              </div>
            )}
            {testimonial?.globalReady && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 text-sm">🌍</span>
                  </div>
                  <span className="text-sm font-semibold text-blue-800">Global Readiness:</span>
                </div>
                <p className="text-blue-700 text-sm mt-1">{testimonial.globalReady}</p>
              </div>
            )}
            {testimonial?.licensing && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm">📜</span>
                  </div>
                  <span className="text-sm font-semibold text-green-800">Licensing Achievement:</span>
                </div>
                <p className="text-green-700 text-sm mt-1">{testimonial.licensing}</p>
              </div>
            )}
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <h4 className="font-semibold text-[#001f3f] mb-3">Key Achievements</h4>
            <div className="space-y-2">
              {testimonial?.achievements?.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">{achievement}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button 
            onClick={() => handleModalAction('shareStory')}
            className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
          >
            <FaShare className="text-sm" />
            <span>Share Your Story</span>
          </button>
          <button 
            onClick={onClose}
            className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300"
          >
            Close
          </button>
        </div>
      </div>
    </ModalWrapper>
  );

  const ShareStoryModal = ({ onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="p-6 space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#28a745] to-[#20c997] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">📖</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Share Your Success Story</h3>
          <p className="text-gray-600 text-sm">Inspire others with your journey from Newton to success</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Your Story Title</label>
            <input type="text" placeholder="e.g., From Classroom to CEO" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all bg-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Your Story</label>
            <textarea 
              rows="4" 
              placeholder="Share your inspiring journey..."
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all bg-white"
            ></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Your Role</label>
            <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all bg-white">
              <option>Current Student</option>
              <option>Alumni</option>
              <option>Parent</option>
              <option>Industry Partner</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button className="flex-1 bg-gradient-to-r from-[#28a745] to-[#20c997] text-white py-3 rounded-xl font-semibold hover:from-[#20c997] hover:to-[#28a745] transition-all duration-300 shadow-lg hover:shadow-xl">
            Submit Story
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">
            Cancel
          </button>
        </div>
      </div>
    </ModalWrapper>
  );

  // Render active modal
  const renderModal = () => {
    switch (activeModal) {
      case 'videoTestimonial':
        return <VideoTestimonialModal testimonial={modalData} onClose={closeModal} />;
      case 'successStory':
        return <SuccessStoryModal testimonial={modalData} onClose={closeModal} />;
      case 'shareStory':
        return <ShareStoryModal onClose={closeModal} />;
      default:
        return null;
    }
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    program: '',
    graduationYear: '',
    testimonial: '',
    type: 'student',
    rating: 5,
    consent: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({
      name: '',
      email: '',
      role: '',
      program: '',
      graduationYear: '',
      testimonial: '',
      type: 'student',
      rating: 5,
      consent: false
    });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 lg:w-24 lg:h-24 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-3xl mb-6 shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <span className="text-3xl lg:text-4xl">🌟</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#001f3f] mb-4 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] bg-clip-text text-transparent">
            Success Stories
          </h1>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] mx-auto mb-6 rounded-full"></div>
          <p className="text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
            Discover inspiring journeys and remarkable achievements from our students and alumni community
          </p>
        </div>

        {/* Enhanced Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-3 lg:gap-4 mb-12 lg:mb-16">
          {[
            { 
              id: 'students', 
              name: 'Student Voices', 
              icon: <FaUserGraduate className="text-lg" />, 
              count: testimonials.students.length 
            },
            { 
              id: 'alumni', 
              name: 'Alumni Success', 
              icon: <FaBriefcase className="text-lg" />, 
              count: testimonials.alumni.length 
            }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setCurrentTestimonial(0);
                setIsPlaying(false);
              }}
              className={`flex items-center gap-3 px-6 lg:px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 border-2 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white border-transparent shadow-2xl -translate-y-1'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-lg hover:shadow-xl border-gray-200'
              }`}
            >
              {tab.icon}
              <span className="text-base lg:text-lg whitespace-nowrap">{tab.name}</span>
              <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Enhanced Testimonial Slider */}
        <div className="relative max-w-6xl mx-auto mb-16 lg:mb-20">
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-500 hover:shadow-3xl">
            <div className="p-6 lg:p-10 xl:p-12">
              <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-8">
                {/* Image Section */}
                <div className="flex-shrink-0 w-full lg:w-1/3">
                  <div className="relative">
                    <img
                      src={testimonials[activeTab][currentTestimonial].image}
                      alt={testimonials[activeTab][currentTestimonial].name}
                      className="w-full h-48 lg:h-64 xl:h-72 rounded-2xl object-cover shadow-lg border-4 border-[#d4af37]"
                    />
                    <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-gradient-to-r from-[#d4af37] to-[#ffed4e] rounded-full flex items-center justify-center shadow-lg">
                      <FaQuoteLeft className="text-white text-lg" />
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="flex-1 min-w-0">
                  <div className="mb-6 lg:mb-8">
                    <p className="text-lg lg:text-xl text-gray-700 leading-relaxed font-light">
                      "{testimonials[activeTab][currentTestimonial].quote}"
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-xl text-[#001f3f]">
                        {testimonials[activeTab][currentTestimonial].name}
                      </h4>
                      <p className="text-gray-600 text-base">
                        {testimonials[activeTab][currentTestimonial].role}
                        {activeTab === 'alumni' && testimonials[activeTab][currentTestimonial].company && (
                          <span className="text-gray-500"> • {testimonials[activeTab][currentTestimonial].company}</span>
                        )}
                      </p>
                      <div className="flex items-center mt-2 space-x-4">
                        {activeTab === 'students' && (
                          <>
                            <div className="flex">
                              {renderStars(testimonials[activeTab][currentTestimonial].rating)}
                            </div>
                            <span className="text-sm text-gray-500">
                              {testimonials[activeTab][currentTestimonial].program} ({testimonials[activeTab][currentTestimonial].year})
                            </span>
                          </>
                        )}
                        {activeTab === 'alumni' && (
                          <span className="text-sm text-gray-500">
                            {testimonials[activeTab][currentTestimonial].year}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                      {activeTab === 'students' && (
                        <button
                          onClick={() => handleModalAction('videoTestimonial', testimonials[activeTab][currentTestimonial])}
                          className="flex items-center space-x-2 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white px-5 py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl"
                        >
                          <FaVideo />
                          <span>Watch Video</span>
                        </button>
                      )}
                      <button
                        onClick={() => handleModalAction('successStory', testimonials[activeTab][currentTestimonial])}
                        className="flex items-center space-x-2 bg-white text-[#001f3f] px-5 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl border border-gray-200"
                      >
                        <span>Read Full Story</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Achievements Section */}
            <div className="bg-gradient-to-r from-gray-50 to-blue-50/50 px-6 lg:px-10 xl:px-12 py-6 border-t border-gray-200/50">
              <h4 className="font-semibold text-[#001f3f] text-lg mb-4 flex items-center">
                <div className="w-2 h-6 bg-gradient-to-b from-[#d4af37] to-[#ffed4e] rounded-full mr-3"></div>
                Key Highlights & Achievements
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="space-y-2">
                  {testimonials[activeTab][currentTestimonial].achievements.slice(0, 3).map((achievement, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-gray-700 text-sm">{achievement}</span>
                    </li>
                  ))}
                </ul>
                <div className="space-y-3">
                  {/* Special highlights */}
                  {testimonials[activeTab][currentTestimonial].transformation && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3">
                      <p className="text-yellow-800 text-sm font-semibold">🎯 {testimonials[activeTab][currentTestimonial].transformation}</p>
                    </div>
                  )}
                  {testimonials[activeTab][currentTestimonial].globalReady && (
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
                      <p className="text-blue-800 text-sm font-semibold">🌍 {testimonials[activeTab][currentTestimonial].globalReady}</p>
                    </div>
                  )}
                  {testimonials[activeTab][currentTestimonial].licensing && (
                    <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                      <p className="text-green-800 text-sm font-semibold">📜 {testimonials[activeTab][currentTestimonial].licensing}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-6 bg-white p-3 lg:p-4 rounded-2xl shadow-2xl text-[#001f3f] hover:bg-gray-50 transition-all duration-300 hover:scale-110 border border-gray-200 group"
            aria-label="Previous testimonial"
          >
            <FaChevronLeft className="w-5 h-5 lg:w-6 lg:h-6 group-hover:text-[#d4af37] transition-colors" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-6 bg-white p-3 lg:p-4 rounded-2xl shadow-2xl text-[#001f3f] hover:bg-gray-50 transition-all duration-300 hover:scale-110 border border-gray-200 group"
            aria-label="Next testimonial"
          >
            <FaChevronRight className="w-5 h-5 lg:w-6 lg:h-6 group-hover:text-[#d4af37] transition-colors" />
          </button>

          {/* Enhanced Controls */}
          <div className="flex flex-col sm:flex-row justify-center items-center mt-8 space-y-4 sm:space-y-0 sm:space-x-6">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-2 bg-white text-[#001f3f] px-5 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl border border-gray-200"
            >
              {isPlaying ? (
                <>
                  <FaPause className="text-sm" />
                  <span>Pause Auto-play</span>
                </>
              ) : (
                <>
                  <FaPlay className="text-sm" />
                  <span>Start Auto-play</span>
                </>
              )}
            </button>

            {/* Enhanced Dots Indicator */}
            <div className="flex space-x-3">
              {testimonials[activeTab].map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentTestimonial(index);
                    setIsPlaying(false);
                  }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial 
                      ? 'bg-[#001f3f] w-8 scale-125' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Submit Testimonial Form */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden mb-16">
          <div className="p-8 lg:p-12">
            <div className="text-center mb-8">
              <h3 className="text-3xl lg:text-4xl font-bold text-[#001f3f] mb-4 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] bg-clip-text text-transparent">
                Share Your Journey
              </h3>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Inspire the next generation of Newton Institute students with your success story
              </p>
            </div>

            {isSubmitted ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-green-800 mb-2">Thank You!</h4>
                <p className="text-green-700">Your story has been submitted and will be reviewed soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-3">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all text-base bg-white shadow-sm"
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-3">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all text-base bg-white shadow-sm"
                      required
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                  <div>
                    <label htmlFor="role" className="block text-sm font-semibold text-gray-700 mb-3">
                      Your Role *
                    </label>
                    <input
                      type="text"
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all text-base bg-white shadow-sm"
                      required
                      placeholder="Current student, Alumni, etc."
                    />
                  </div>
                  <div>
                    <label htmlFor="type" className="block text-sm font-semibold text-gray-700 mb-3">
                      Story Type *
                    </label>
                    <select
                      id="type"
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all text-base bg-white shadow-sm"
                      required
                    >
                      <option value="student">Student Testimonial</option>
                      <option value="alumni">Alumni Success Story</option>
                      <option value="parent">Parent Perspective</option>
                      <option value="video">Video Testimonial</option>
                    </select>
                  </div>
                </div>

                {(formData.type === 'student' || formData.type === 'alumni') && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                    <div>
                      <label htmlFor="program" className="block text-sm font-semibold text-gray-700 mb-3">
                        Program of Study
                      </label>
                      <input
                        type="text"
                        id="program"
                        name="program"
                        value={formData.program}
                        onChange={handleChange}
                        className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all text-base bg-white shadow-sm"
                        placeholder="e.g. BSc Computer Science"
                      />
                    </div>
                    <div>
                      <label htmlFor="graduationYear" className="block text-sm font-semibold text-gray-700 mb-3">
                        {formData.type === 'student' ? 'Expected Graduation Year' : 'Graduation Year'}
                      </label>
                      <input
                        type="text"
                        id="graduationYear"
                        name="graduationYear"
                        value={formData.graduationYear}
                        onChange={handleChange}
                        className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all text-base bg-white shadow-sm"
                        placeholder={formData.type === 'student' ? 'e.g. 2024' : 'e.g. 2018'}
                      />
                    </div>
                  </div>
                )}

                {formData.type === 'student' && (
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <label className="block text-sm font-semibold text-gray-700 mb-4">
                      Rate Your Experience (1-5 stars)
                    </label>
                    <div className="flex space-x-2 justify-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormData({ ...formData, rating: star })}
                          className="text-3xl focus:outline-none transition-transform hover:scale-110"
                        >
                          <FaStar className={star <= formData.rating ? 'text-yellow-400' : 'text-gray-300'} />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="testimonial" className="block text-sm font-semibold text-gray-700 mb-3">
                    Your Success Story *
                  </label>
                  <textarea
                    id="testimonial"
                    name="testimonial"
                    value={formData.testimonial}
                    onChange={handleChange}
                    rows="6"
                    className="w-full px-4 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all text-base bg-white shadow-sm resize-none"
                    required
                    placeholder="Share your inspiring journey, challenges overcome, and achievements at Newton Institute..."
                  ></textarea>
                </div>

                <div className="flex items-start space-x-4 bg-blue-50 rounded-2xl p-6">
                  <div className="flex items-center h-6 mt-1">
                    <input
                      id="consent"
                      name="consent"
                      type="checkbox"
                      checked={formData.consent}
                      onChange={handleChange}
                      className="focus:ring-[#d4af37] h-5 w-5 text-[#d4af37] border-gray-300 rounded"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="consent" className="font-semibold text-gray-700">
                      I consent to having my testimonial published *
                    </label>
                    <p className="text-gray-600 text-sm mt-1">
                      Your story may be featured on Newton Institute's website, social media, and marketing materials to inspire future students.
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] hover:from-[#0f3a6b] hover:to-[#001f3f] text-white font-bold py-5 px-8 rounded-2xl transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 text-lg"
                >
                  Share Your Success Story
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Render Active Modal */}
      {renderModal()}

      {/* Add custom animations to global CSS */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.4s ease-out;
        }
      `}</style>
    </div>
  );
};

export default TestimonialSection;