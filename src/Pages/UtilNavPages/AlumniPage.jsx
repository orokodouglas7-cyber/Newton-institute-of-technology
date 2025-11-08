import React, { useState, useEffect } from "react";

const AlumniPage = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedEvent, setExpandedEvent] = useState(null);
  const [expandedProfile, setExpandedProfile] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [modalData, setModalData] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    graduationYear: "",
    program: "",
    interests: [],
  });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prev) => {
      if (checked) {
        return {
          ...prev,
          interests: [...prev.interests, value],
        };
      } else {
        return {
          ...prev,
          interests: prev.interests.filter((item) => item !== value),
        };
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    handleModalAction('joinSuccess', formData);
    setFormData({
      name: "",
      email: "",
      graduationYear: "",
      program: "",
      interests: [],
    });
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

  const MentorModal = ({ onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">👨‍🏫</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Become a Mentor</h3>
          <p className="text-gray-600 text-sm">Share your expertise and guide the next generation of Newton innovators</p>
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
            <label className="block text-sm font-medium text-gray-700 mb-2">Area of Expertise</label>
            <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all">
              <option>Select your field</option>
              <option>Full Stack Software Development</option>
              <option>Mobile App Development</option>
              <option>Cybersecurity</option>
              <option>Data Science & Analytics</option>
              <option>Artificial Intelligence</option>
              <option>Beauty Therapy & Cosmetology</option>
              <option>Graphic Design</option>
              <option>Heavy Equipment Operation</option>
              <option>Music Production</option>
              <option>Professional Driving</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl">
            Submit Application
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">
            Cancel
          </button>
        </div>
      </div>
    </ModalWrapper>
  );

  const DonateModal = ({ onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#d4af37] to-[#ffed4e] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">🎓</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Support Success Scholarship</h3>
          <p className="text-gray-600 text-sm">Help talented students follow in your footsteps through financial support</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Donation Amount</label>
            <div className="grid grid-cols-3 gap-2">
              {['KES 1,000', 'KES 5,000', 'KES 10,000'].map((amount) => (
                <button key={amount} className="py-2 border border-gray-300 rounded-xl hover:border-[#d4af37] transition-colors">
                  {amount}
                </button>
              ))}
            </div>
            <input type="text" placeholder="Other amount" className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" />
          </div>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 bg-gradient-to-r from-[#d4af37] to-[#ffed4e] text-[#001f3f] py-3 rounded-xl font-semibold hover:from-[#ffed4e] hover:to-[#d4af37] transition-all duration-300 shadow-lg hover:shadow-xl">
            Proceed to Donate
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">
            Cancel
          </button>
        </div>
      </div>
    </ModalWrapper>
  );

  const ShareStoryModal = ({ onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6">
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
            <input type="text" placeholder="e.g., From Classroom to CEO" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Your Story</label>
            <textarea 
              rows="4" 
              placeholder="Share your inspiring journey..."
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all"
            ></textarea>
          </div>
        </div>

        <div className="flex gap-3">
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

  const EventRegistrationModal = ({ event, onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">📝</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Register for Event</h3>
          <p className="text-gray-600 text-sm">{event?.title || "Alumni Event"}</p>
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
            <label className="block text-sm font-medium text-gray-700 mb-2">Graduation Year</label>
            <input type="number" placeholder="2020" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" />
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

  const JobApplicationModal = ({ job, onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#6f42c1] to-[#8b5cf6] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">💼</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Apply for Position</h3>
          <p className="text-gray-600 text-sm">{job?.position || "Career Opportunity"}</p>
          <p className="text-sm text-gray-500 mt-1">{job?.company || "Newton Alumni Network"}</p>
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
            <label className="block text-sm font-medium text-gray-700 mb-2">Upload Resume</label>
            <input type="file" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" />
          </div>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 bg-gradient-to-r from-[#6f42c1] to-[#8b5cf6] text-white py-3 rounded-xl font-semibold hover:from-[#8b5cf6] hover:to-[#6f42c1] transition-all duration-300 shadow-lg hover:shadow-xl">
            Submit Application
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">
            Cancel
          </button>
        </div>
      </div>
    </ModalWrapper>
  );

  const MentorshipJoinModal = ({ program, onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#dc3545] to-[#e83e8c] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">👥</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Join Mentorship Program</h3>
          <p className="text-gray-600 text-sm">{program?.position || "Alumni Mentorship"}</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Are you seeking or offering mentorship?</label>
            <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all">
              <option>Seeking mentorship</option>
              <option>Offering mentorship</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Area of Interest</label>
            <input type="text" placeholder="e.g., Career development, Entrepreneurship" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" />
          </div>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 bg-gradient-to-r from-[#dc3545] to-[#e83e8c] text-white py-3 rounded-xl font-semibold hover:from-[#e83e8c] hover:to-[#dc3545] transition-all duration-300 shadow-lg hover:shadow-xl">
            Join Program
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">
            Cancel
          </button>
        </div>
      </div>
    </ModalWrapper>
  );

  const ConnectMentorModal = ({ alumnus, onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">🤝</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Connect for Mentorship</h3>
          <p className="text-gray-600 text-sm">Request mentorship from {alumnus?.name || "Alumni Mentor"}</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
            <textarea 
              rows="4" 
              placeholder={`Hi ${alumnus?.name}, I'm interested in learning from your experience...`}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all"
            ></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Your Goals</label>
            <input type="text" placeholder="What do you hope to achieve through this mentorship?" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all" />
          </div>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl">
            Send Request
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300">
            Cancel
          </button>
        </div>
      </div>
    </ModalWrapper>
  );

  const JoinSuccessModal = ({ formData, onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6 text-center">
        <div className="w-20 h-20 bg-gradient-to-r from-[#28a745] to-[#20c997] rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl text-white">🎉</span>
        </div>
        <h3 className="text-2xl font-bold text-[#001f3f] mb-2">Welcome to the Alumni Network!</h3>
        <p className="text-gray-600 mb-4">
          Thank you <span className="font-semibold text-[#001f3f]">{formData?.name}</span> for joining the Newton Alumni Success Network.
        </p>
        <p className="text-sm text-gray-500 mb-6">
          You'll receive updates about alumni events, career opportunities, and networking sessions.
        </p>
        
        <div className="bg-gradient-to-r from-gray-50 to-blue-50/50 p-4 rounded-xl border border-gray-200/50">
          <h4 className="font-semibold text-[#001f3f] mb-2">Next Steps:</h4>
          <ul className="text-sm text-gray-600 space-y-1 text-left">
            <li>• Complete your alumni profile</li>
            <li>• Explore mentorship opportunities</li>
            <li>• Check upcoming alumni events</li>
            <li>• Connect with fellow graduates</li>
          </ul>
        </div>

        <button 
          onClick={onClose}
          className="w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Explore Alumni Portal
        </button>
      </div>
    </ModalWrapper>
  );

  const CareerPortalModal = ({ onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6 text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-white">🎯</span>
        </div>
        <h3 className="text-xl font-bold text-[#001f3f] mb-2">Career Success Portal</h3>
        <p className="text-gray-600 text-sm mb-6">
          Access exclusive career resources, job opportunities, and professional development tools.
        </p>

        <div className="space-y-3">
          <button className="w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl">
            View Job Board
          </button>
          <button className="w-full bg-gradient-to-r from-[#d4af37] to-[#ffed4e] text-[#001f3f] py-3 rounded-xl font-semibold hover:from-[#ffed4e] hover:to-[#d4af37] transition-all duration-300 shadow-lg hover:shadow-xl">
            Resume Review
          </button>
          <button className="w-full bg-gradient-to-r from-[#28a745] to-[#20c997] text-white py-3 rounded-xl font-semibold hover:from-[#20c997] hover:to-[#28a745] transition-all duration-300 shadow-lg hover:shadow-xl">
            Career Counseling
          </button>
        </div>

        <button onClick={onClose} className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300 mt-4">
          Maybe Later
        </button>
      </div>
    </ModalWrapper>
  );

  const JoinDirectoryModal = ({ onClose }) => (
    <ModalWrapper onClose={onClose}>
      <div className="space-y-6 text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">📋</span>
          </div>
          <h3 className="text-xl font-bold text-[#001f3f] mb-2">Join Success Directory</h3>
          <p className="text-gray-600 text-sm mb-6">
            Be featured in our alumni directory and connect with students and fellow graduates.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-left">Professional Bio</label>
              <textarea 
                rows="3" 
                placeholder="Share your professional journey and expertise..."
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all"
              ></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-left">Willing to mentor?</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all">
                <option>Yes, I'm open to mentoring</option>
                <option>Maybe later</option>
                <option>Not at this time</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] text-[#001f3f] py-3 rounded-xl font-semibold hover:from-[#ffed4e] hover:to-[#d4af37] transition-all duration-300 shadow-lg hover:shadow-xl">
              Join Directory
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
        case 'mentor':
          return <MentorModal onClose={closeModal} />;
        case 'donate':
          return <DonateModal onClose={closeModal} />;
        case 'shareStory':
          return <ShareStoryModal onClose={closeModal} />;
        case 'eventRegistration':
          return <EventRegistrationModal event={modalData} onClose={closeModal} />;
        case 'jobApplication':
          return <JobApplicationModal job={modalData} onClose={closeModal} />;
        case 'mentorshipJoin':
          return <MentorshipJoinModal program={modalData} onClose={closeModal} />;
        case 'connectMentor':
          return <ConnectMentorModal alumnus={modalData} onClose={closeModal} />;
        case 'joinSuccess':
          return <JoinSuccessModal formData={modalData} onClose={closeModal} />;
        case 'careerPortal':
          return <CareerPortalModal onClose={closeModal} />;
        case 'joinDirectory':
          return <JoinDirectoryModal onClose={closeModal} />;
        default:
          return null;
      }
    };

    // Alumni Network Data - Updated to match program details
    const alumniNetwork = {
      overview:
        "Newton Institute of Technology Kenya has empowered over 15,000 graduates to excel in their careers, launch successful businesses, and pursue advanced education worldwide. Our alumni network fosters lifelong relationships and creates opportunities for professional growth, mentorship, and giving back.",
      benefits: [
        "Access to exclusive career opportunities",
        "Invitations to alumni-only events",
        "Mentorship programs with current students",
        "Continuing education discounts",
        "Campus facility access",
        "Networking with fellow graduates",
      ],
      stats: [
        { value: "15,000+", label: "Successful Alumni", icon: "👥" },
        { value: "68%", label: "In Leadership Positions", icon: "💼" },
        { value: "42%", label: "Started Businesses", icon: "🚀" },
        { value: "85%", label: "Participate in Mentorship", icon: "🤝" },
      ],
      pathways: [
        {
          title: "ICT & Tech Careers",
          description: "Graduates excelling in software, cybersecurity, and data roles",
          count: "6,500+",
          icon: "💻"
        },
        {
          title: "Beauty & Wellness",
          description: "Alumni leading in cosmetology, spa management, and beauty entrepreneurship",
          count: "3,200+",
          icon: "💄"
        },
        {
          title: "Technical & Engineering",
          description: "Heavy equipment operators and technical specialists",
          count: "2,800+",
          icon: "🏗️"
        },
        {
          title: "Creative Arts",
          description: "Music producers, graphic designers, and creative professionals",
          count: "1,500+",
          icon: "🎨"
        }
      ]
    };

    // Events Data - Updated to match program areas
    const events = [
      {
        id: 1,
        title: "Tech Alumni Innovation Summit",
        date: "2024-11-15",
        location: "Nairobi Campus",
        description:
          "Celebrating the remarkable achievements of Newton tech graduates. Featuring success stories from software developers, cybersecurity experts, and AI specialists.",
        type: "success-stories",
      },
      {
        id: 2,
        title: "Beauty & Wellness Entrepreneurship Forum",
        date: "2024-09-20",
        location: "Innovation Hub",
        description:
          "Learn from alumni entrepreneurs who built successful beauty businesses. Networking session with industry leaders and business mentors from cosmetology and spa management.",
        type: "professional",
      },
      {
        id: 3,
        title: "Technical Skills Career Panel",
        date: "2024-08-10",
        location: "Virtual & On-Campus",
        description:
          "Alumni from heavy equipment, driving, and technical programs share their career journeys and how Newton prepared them for success. Q&A session for current students.",
        type: "professional",
      },
      {
        id: 4,
        title: "Creative Arts Showcase",
        date: "2024-09-05",
        location: "Creative Arts Building",
        description:
          "Graduates in music production, graphic design, and creative fields present their work and career paths. Perfect for aspiring creative professionals.",
        type: "innovation",
      },
    ];

    // Career Networking Data - Updated with program-specific opportunities
    const careerOpportunities = [
      {
        id: 1,
        position: "Senior Full Stack Developer",
        company: "Tech Solutions Africa",
        posted: "2024-05-10",
        description:
          "Looking for Full Stack Development graduates with 5+ years experience in modern web technologies. Alumni applicants receive priority consideration.",
        type: "job",
        alumni: "Sarah Mwangi, Class of 2018 - Now Tech Lead"
      },
      {
        id: 2,
        position: "Cybersecurity Consultant",
        company: "Secure Systems Kenya",
        posted: "2024-05-01",
        description:
          "Seeking Cybersecurity graduates to help clients protect their digital assets. Join our growing team of Newton security experts.",
        type: "job",
        alumni: "David Ochieng, Class of 2019 - Now Security Manager"
      },
      {
        id: 3,
        position: "Beauty Salon Owner Mentorship",
        company: "Newton Entrepreneurship Center",
        posted: "2024-05-15",
        description:
          "Successful beauty therapy alumni guide new entrepreneurs in launching and managing beauty businesses.",
        type: "mentorship",
        alumni: "Grace Akinyi, Class of 2017 - Founder of Natural Glow Skincare"
      },
    ];

    // Enhanced Notable Alumni with program-specific stories
    const notableAlumni = [
      {
        id: 1,
        name: "Dr. Amina Wanjiru",
        graduationYear: "2015",
        program: "Full Stack Software Development",
        currentPosition: "CTO, SafiTech Solutions",
        achievements: [
          "Founded leading African fintech company serving 2M+ users",
          "Named Top 40 Under 40 in Technology Africa",
          "Established scholarship fund supporting 50+ students at Newton",
          "From campus coding projects to tech empire"
        ],
        photo: "👩🏾‍💻",
        story: "Started as a curious ICT student at Newton, built first web application in campus lab, now leads a team of 150 developers building innovative solutions",
        impact: "Created 300+ jobs in tech sector across East Africa"
      },
      {
        id: 2,
        name: "James Omondi",
        graduationYear: "2018",
        program: "Heavy Equipment Operator",
        currentPosition: "Founder & CEO, BuildEast Africa",
        achievements: [
          "Built construction company from single truck to 50+ equipment fleet",
          "Recipient of National Engineering Excellence Award",
          "Regular guest lecturer and mentor at Newton",
          "Provides internships for 20+ students annually"
        ],
        photo: "👷🏾‍♂️",
        story: "Began with Newton's hands-on equipment training program, now oversees major infrastructure projects across East Africa",
        impact: "Contributing to national development projects worth billions"
      },
      {
        id: 3,
        name: "Sarah Mumbi",
        graduationYear: "2019",
        program: "Beauty Therapy",
        currentPosition: "Founder, Natural Glow Skincare",
        achievements: [
          "Developed award-winning organic product line exported to 12 countries",
          "Featured in Forbes Africa 30 Under 30",
          "Provides internships and training for current Newton students",
          "From classroom formulations to international brand"
        ],
        photo: "💄",
        story: "Started making natural products in Newton's beauty labs during practical sessions, now runs a thriving export business with global reach",
        impact: "Empowering women through beauty entrepreneurship across Africa"
      },
      {
        id: 4,
        name: "Mike Kamau",
        graduationYear: "2017",
        program: "Data Science & Analytics",
        currentPosition: "Director, AgriData Insights",
        achievements: [
          "Pioneered data-driven farming technologies for smallholder farmers",
          "Recipient of Youth Entrepreneur of the Year Award",
          "Partnered with Newton for agricultural research projects",
          "From data analysis projects to agri-tech leadership"
        ],
        photo: "📊",
        story: "Developed first data models during Newton's Data Science program, now revolutionizing farming decisions across East Africa",
        impact: "Improved yields for 10,000+ smallholder farmers using data insights"
      },
      {
        id: 5,
        name: "Linda Wanjiku",
        graduationYear: "2020",
        program: "Mobile Application Development",
        currentPosition: "Lead Mobile Developer, FinTech Innovations",
        achievements: [
          "Built mobile banking apps serving 500,000+ users",
          "Won National App Development Award 2023",
          "Mentors current Newton mobile development students",
          "From mobile app class projects to financial technology leader"
        ],
        photo: "📱",
        story: "Created first mobile app prototype at Newton, now leads team building financial solutions for the unbanked",
        impact: "Increasing financial inclusion through innovative mobile solutions"
      },
      {
        id: 6,
        name: "Robert Mutiso",
        graduationYear: "2016",
        program: "Cybersecurity",
        currentPosition: "Chief Security Officer, BankSecure Africa",
        achievements: [
          "Protected financial institutions from 1000+ cyber attacks",
          "Developed national cybersecurity standards",
          "Guest lectures on cybersecurity at Newton",
          "From security labs to protecting national financial infrastructure"
        ],
        photo: "🛡️",
        story: "Started with ethical hacking exercises at Newton, now leads security for major African financial institutions",
        impact: "Securing digital financial transactions worth billions annually"
      }
    ];

    // Student Success Stories for Inspiration
    const successStories = [
      {
        id: 1,
        name: "From Classroom to Tech Leadership",
        description: "How Newton ICT graduates are leading in various tech industries",
        count: "4,200+",
        icon: "💻"
      },
      {
        id: 2,
        name: "Beauty Entrepreneurs",
        description: "Graduates who launched successful beauty and wellness businesses",
        count: "1,800+",
        icon: "💄"
      },
      {
        id: 3,
        name: "Technical Specialists",
        description: "Heavy equipment operators and technical experts in high demand",
        count: "2,600+",
        icon: "🏗️"
      },
      {
        id: 4,
        name: "Creative Professionals",
        description: "Music producers and designers making their mark",
        count: "900+",
        icon: "🎨"
      }
    ];

    // Categories
    const categories = [
      { 
        id: 'overview', 
        name: 'Overview', 
        icon: '📊', 
        bgColor: 'bg-gradient-to-r from-[#001f3f] to-[#0f3a6b]',
      },
      { 
        id: 'success', 
        name: 'Success Stories', 
        icon: '⭐', 
        bgColor: 'bg-gradient-to-r from-[#d4af37] to-[#ffed4e]',
      },
      { 
        id: 'events', 
        name: 'Events', 
        icon: '🎪', 
        bgColor: 'bg-gradient-to-r from-[#28a745] to-[#20c997]',
      },
      { 
        id: 'career', 
        name: 'Career', 
        icon: '💼', 
        bgColor: 'bg-gradient-to-r from-[#6f42c1] to-[#8b5cf6]',
      },
      { 
        id: 'profiles', 
        name: 'Profiles', 
        icon: '👥', 
        bgColor: 'bg-gradient-to-r from-[#dc3545] to-[#e83e8c]',
      }
    ];

    // Program options for the form
    const programOptions = [
      "Full Stack Software Development",
      "Mobile Application Development", 
      "Cybersecurity",
      "Data Science & Analytics",
      "Python Programming",
      "Artificial Intelligence",
      "Basic Computer Skills",
      "Advanced Computer Skills",
      "IC3 Digital Literacy",
      "Computer and Printer Repair",
      "Graphic Design",
      "DevOps",
      "Cosmetology",
      "Hairdressing",
      "Beauty Therapy",
      "Nail Technology", 
      "Barbering",
      "Dreadlocks and Microlocks",
      "Microblading",
      "Makeup Artistry",
      "Skincare and Facial Treatments",
      "Massage Therapy",
      "Laser Hair Removal",
      "Aromatherapy",
      "Eyebrow and Eyelash Extension",
      "Spa Management",
      "Music Production",
      "Professional Instrumental Program",
      "Voice & Vocals",
      "Heavy Equipment Operator",
      "Agricultural & Construction Equipment",
      "Professional Driving"
    ];

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 py-8 px-4 sm:px-6 lg:px-8 pb-24 sm:pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl mb-4 sm:mb-6 shadow-lg">
              <span className="text-2xl sm:text-3xl">🎓</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#001f3f] mb-3 sm:mb-4">Alumni Success Network</h1>
            <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] mx-auto mb-4 sm:mb-6 rounded-full"></div>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Where Graduates Become Leaders, Innovators, and Changemakers. Join 15,000+ successful Newton alumni worldwide.
            </p>
          </div>

          {/* Success Pathways */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-12">
            {alumniNetwork.pathways.map((pathway, index) => (
              <div 
                key={index} 
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200/50 group hover:-translate-y-1"
              >
                <div className="text-2xl sm:text-3xl mb-2 text-center">{pathway.icon}</div>
                <h3 className="font-bold text-[#001f3f] text-sm sm:text-base mb-1 text-center">{pathway.title}</h3>
                <p className="text-xl sm:text-2xl font-bold text-[#d4af37] mb-1 text-center">{pathway.count}</p>
                <p className="text-xs sm:text-sm text-gray-600 leading-tight text-center">{pathway.description}</p>
              </div>
            ))}
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                  activeTab === category.id
                    ? `${category.bgColor} text-white shadow-xl -translate-y-0.5`
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md hover:shadow-lg border border-gray-200'
                }`}
              >
                <span className="text-base sm:text-lg">{category.icon}</span>
                <span className="text-sm sm:text-base whitespace-nowrap">{category.name}</span>
              </button>
            ))}
          </div>

          {/* Content Sections */}
          <div className="max-w-7xl mx-auto">
            {/* Overview Section */}
            {activeTab === "overview" && (
              <div className="space-y-6 sm:space-y-8">
                <section className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-4 sm:mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-lg flex items-center justify-center">
                      <span className="text-lg text-white">🏛️</span>
                    </div>
                    Building Futures, Creating Impact
                  </h2>
                  <p className="text-gray-600 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
                    {alumniNetwork.overview}
                  </p>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10">
                    {alumniNetwork.stats.map((stat, index) => (
                      <div
                        key={index}
                        className="bg-gradient-to-br from-[#001f3f] to-[#0f3a6b] p-4 sm:p-6 rounded-xl text-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                      >
                        <div className="text-2xl sm:text-3xl mb-2">{stat.icon}</div>
                        <p className="text-2xl sm:text-3xl font-bold text-[#ffd700] mb-1 sm:mb-2">
                          {stat.value}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-200">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold text-[#001f3f] mb-4 sm:mb-6 flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-lg flex items-center justify-center">
                      <span className="text-sm">✓</span>
                    </div>
                    Why Our Graduates Succeed
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                    {alumniNetwork.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start bg-gray-50/50 backdrop-blur-sm p-3 sm:p-4 rounded-xl border border-gray-200/50 hover:border-[#d4af37] transition-all duration-300 group">
                        <div className="bg-[#001f3f] text-[#d4af37] rounded-full h-5 w-5 sm:h-6 sm:w-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-xs sm:text-sm group-hover:scale-110 transition-transform">
                          ✓
                        </div>
                        <p className="text-gray-700 font-medium text-sm sm:text-base">{benefit}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Give Back Section */}
                <section className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-4 sm:mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#28a745] to-[#20c997] rounded-lg flex items-center justify-center">
                      <span className="text-lg text-white">🤝</span>
                    </div>
                    Pay It Forward - Inspire the Next Generation
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 sm:p-6 border border-gray-200/50 hover:border-[#d4af37] shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-1">
                      <div className="text-3xl mb-3 text-center">👨‍🏫</div>
                      <h3 className="font-bold text-[#001f3f] mb-2 sm:mb-3 text-lg text-center">Mentor Students</h3>
                      <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base text-center">
                        Share your success journey and guide the next generation of Newton innovators.
                      </p>
                      <button 
                        onClick={() => handleModalAction('mentor')}
                        className="w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-2.5 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm"
                      >
                        Become a Mentor
                      </button>
                    </div>
                    
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 sm:p-6 border border-gray-200/50 hover:border-[#d4af37] shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-1">
                      <div className="text-3xl mb-3 text-center">🎓</div>
                      <h3 className="font-bold text-[#001f3f] mb-2 sm:mb-3 text-lg text-center">Success Scholarship Fund</h3>
                      <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base text-center">
                        Support talented students following in your footsteps through financial contributions.
                      </p>
                      <button 
                        onClick={() => handleModalAction('donate')}
                        className="w-full bg-gradient-to-r from-[#d4af37] to-[#ffed4e] text-[#001f3f] py-2.5 rounded-xl font-semibold hover:from-[#ffed4e] hover:to-[#d4af37] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm"
                      >
                        Donate Now
                      </button>
                    </div>
                    
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 sm:p-6 border border-gray-200/50 hover:border-[#d4af37] shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-1">
                      <div className="text-3xl mb-3 text-center">📖</div>
                      <h3 className="font-bold text-[#001f3f] mb-2 sm:mb-3 text-lg text-center">Share Your Story</h3>
                      <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base text-center">
                        Return to inspire students with your career journey and industry insights.
                      </p>
                      <button 
                        onClick={() => handleModalAction('shareStory')}
                        className="w-full bg-gradient-to-r from-[#28a745] to-[#20c997] text-white py-2.5 rounded-xl font-semibold hover:from-[#20c997] hover:to-[#28a745] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm"
                      >
                        Share Story
                      </button>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* Success Stories Section */}
            {activeTab === "success" && (
              <div className="space-y-6 sm:space-y-8">
                <section className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-2 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-lg flex items-center justify-center">
                      <span className="text-lg text-white">🌍</span>
                    </div>
                    From Newton to the World
                  </h2>
                  <p className="text-gray-600 mb-6 sm:mb-8 text-base sm:text-lg">
                    Discover how our graduates are making remarkable impacts across industries and continents
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
                    {successStories.map((story) => (
                      <div key={story.id} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 sm:p-6 border border-gray-200/50 hover:border-[#d4af37] shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-1">
                        <div className="flex items-center mb-3 sm:mb-4">
                          <div className="text-2xl sm:text-3xl mr-3 sm:mr-4">{story.icon}</div>
                          <div>
                            <h3 className="font-bold text-[#001f3f] text-base sm:text-lg">{story.name}</h3>
                            <p className="text-xl sm:text-2xl font-bold text-[#d4af37]">{story.count}</p>
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm sm:text-base">{story.description}</p>
                      </div>
                    ))}
                  </div>

                  {/* Inspiring Quote */}
                  <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl p-6 sm:p-8 text-center text-white shadow-xl hover:shadow-2xl transition-all duration-300">
                    <blockquote className="text-lg sm:text-xl italic mb-3 sm:mb-4 leading-relaxed">
                      "Newton didn't just give me an education - it gave me the confidence to build my dreams. The hands-on training and supportive community prepared me for real-world challenges."
                    </blockquote>
                    <p className="font-semibold text-[#ffd700] text-sm sm:text-base">- Sarah Mumbi, Founder of Natural Glow Skincare</p>
                  </div>
                </section>

                {/* Join Alumni Network */}
                <section className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-4 sm:mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-lg flex items-center justify-center">
                      <span className="text-lg">🚀</span>
                    </div>
                    Start Your Success Story
                  </h2>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-[#001f3f] mb-3 sm:mb-4">Your Journey Starts Here</h3>
                      <ul className="list-disc pl-5 space-y-2 text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">
                        <li>Join 15,000+ successful Newton graduates worldwide</li>
                        <li>Access exclusive career and business opportunities</li>
                        <li>Connect with mentors who walked your path</li>
                        <li>Get priority consideration for alumni-posted jobs</li>
                        <li>Attend exclusive networking events and workshops</li>
                      </ul>
                      <div className="bg-gradient-to-r from-gray-50 to-blue-50/50 p-3 sm:p-4 rounded-xl border-l-4 border-[#d4af37] shadow-sm">
                        <p className="text-[#001f3f] font-medium text-sm sm:text-base">
                          <span className="font-bold">Note:</span> All Newton graduates automatically qualify for alumni benefits. Stay connected and grow together!
                        </p>
                      </div>
                    </div>

                    <div>
                      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-[#001f3f] mb-1">
                            Full Name
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all text-sm sm:text-base bg-white/80 backdrop-blur-sm"
                            required
                          />
                        </div>

                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-[#001f3f] mb-1">
                            Email
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all text-sm sm:text-base bg-white/80 backdrop-blur-sm"
                            required
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                          <div>
                            <label htmlFor="graduationYear" className="block text-sm font-medium text-[#001f3f] mb-1">
                              Graduation Year
                            </label>
                            <input
                              type="number"
                              id="graduationYear"
                              name="graduationYear"
                              value={formData.graduationYear}
                              onChange={handleChange}
                              className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all text-sm sm:text-base bg-white/80 backdrop-blur-sm"
                              required
                            />
                          </div>

                          <div>
                            <label htmlFor="program" className="block text-sm font-medium text-[#001f3f] mb-1">
                              Program
                            </label>
                            <select
                              id="program"
                              name="program"
                              value={formData.program}
                              onChange={handleChange}
                              className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all text-sm sm:text-base bg-white/80 backdrop-blur-sm"
                              required
                            >
                              <option value="">Select Program</option>
                              {programOptions.map((program) => (
                                <option key={program} value={program}>{program}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-[#001f3f] mb-2">
                            How would you like to engage?
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {[
                              "Mentoring Students",
                              "Alumni Events",
                              "Career Networking",
                              "Giving Back",
                              "Business Partnerships",
                              "Guest Speaking",
                            ].map((interest) => (
                              <div key={interest} className="flex items-center">
                                <input
                                  type="checkbox"
                                  id={interest}
                                  name="interests"
                                  value={interest}
                                  checked={formData.interests.includes(interest)}
                                  onChange={handleCheckboxChange}
                                  className="h-4 w-4 text-[#d4af37] focus:ring-[#d4af37] border-gray-300 rounded transition-all"
                                />
                                <label htmlFor={interest} className="ml-2 text-sm text-gray-700">
                                  {interest}
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 px-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                        >
                          Join the Success Network
                        </button>
                      </form>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* Events Section */}
            {activeTab === "events" && (
              <div className="space-y-6 sm:space-y-8">
                <section className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-4 sm:mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#28a745] to-[#20c997] rounded-lg flex items-center justify-center">
                      <span className="text-lg text-white">🎪</span>
                    </div>
                    Success Events & Networking
                  </h2>

                  <div className="space-y-4">
                    {events.map((event) => (
                      <div
                        key={event.id}
                        className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 sm:p-6 border border-gray-200/50 hover:border-[#d4af37] transition-all duration-300 group hover:-translate-y-1 cursor-pointer"
                        onClick={() => setExpandedEvent(expandedEvent === event.id ? null : event.id)}
                      >
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-[#001f3f] mb-2 group-hover:text-[#0f3a6b] transition-colors">
                              {event.title}
                            </h3>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-gray-600">
                              <div className="flex items-center">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-4 w-4 mr-1 flex-shrink-0"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                  />
                                </svg>
                                <span>
                                  {new Date(event.date).toLocaleDateString("en-US", {
                                    month: "long",
                                    day: "numeric",
                                    year: "numeric",
                                  })}
                                </span>
                              </div>

                              <div className="flex items-center">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-4 w-4 mr-1 flex-shrink-0"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                  />
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                  />
                                </svg>
                                <span>{event.location}</span>
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedEvent(expandedEvent === event.id ? null : event.id);
                            }}
                            className="text-[#d4af37] hover:text-[#c19b2e] text-sm font-medium transition-colors flex items-center gap-1 flex-shrink-0 self-start"
                          >
                            {expandedEvent === event.id ? "Show Less" : "Show More"}
                            <span className="transform transition-transform">{expandedEvent === event.id ? "↑" : "↓"}</span>
                          </button>
                        </div>

                        {expandedEvent === event.id && (
                          <div className="mt-4 pt-4 border-t border-gray-200/50">
                            <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                              {event.description}
                            </p>
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                              <span className="inline-block px-3 py-1 text-xs bg-gray-100 text-[#001f3f] rounded-full font-medium border">
                                {event.type === "success-stories"
                                  ? "Success Stories"
                                  : event.type === "innovation"
                                    ? "Innovation"
                                    : "Professional"}
                              </span>
                              <button 
                                onClick={() => handleModalAction('eventRegistration', event)}
                                className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                              >
                                RSVP Now
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

                <section className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-4 sm:mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-lg flex items-center justify-center">
                      <span className="text-lg">📖</span>
                    </div>
                    Share Your Success Story
                  </h2>
                  <p className="text-gray-600 mb-4 sm:mb-6 text-base sm:text-lg leading-relaxed">
                    Have an inspiring journey to share? Want to host an event or workshop?
                    We'd love to feature your success story and help inspire the next generation of Newton graduates.
                  </p>
                  <button 
                    onClick={() => handleModalAction('shareStory')}
                    className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                  >
                    Share Your Story
                  </button>
                </section>
              </div>
            )}

            {/* Career Section */}
            {activeTab === "career" && (
              <div className="space-y-6 sm:space-y-8">
                <section className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-4 sm:mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#6f42c1] to-[#8b5cf6] rounded-lg flex items-center justify-center">
                      <span className="text-lg text-white">💼</span>
                    </div>
                    Career Success & Opportunities
                  </h2>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-10">
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-[#001f3f] mb-3 sm:mb-4 flex items-center gap-2">
                        <span>💼</span>
                        Exclusive Job Opportunities
                      </h3>
                      <div className="space-y-4">
                        {careerOpportunities
                          .filter((opp) => opp.type === "job")
                          .map((job) => (
                            <div
                              key={job.id}
                              className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 sm:p-6 border border-gray-200/50 hover:border-[#d4af37] transition-all duration-300 group hover:-translate-y-1"
                            >
                              <h4 className="font-bold text-[#001f3f] text-base sm:text-lg mb-1">
                                {job.position}
                              </h4>
                              <p className="text-gray-600 text-sm mb-2">
                                {job.company}
                              </p>
                              <p className="text-gray-500 text-xs mb-3">
                                Posted: {job.posted}
                              </p>
                              <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                                {job.description}
                              </p>
                              <div className="bg-gradient-to-r from-gray-50 to-blue-50/50 p-2 sm:p-3 rounded-lg mb-3">
                                <p className="text-xs text-[#001f3f] font-medium">
                                  💡 Newton Alumni Success: {job.alumni}
                                </p>
                              </div>
                              <button 
                                onClick={() => handleModalAction('jobApplication', job)}
                                className="text-[#d4af37] hover:text-[#c19b2e] text-sm font-semibold flex items-center transition-colors group"
                              >
                                Apply Now
                                <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                              </button>
                            </div>
                          ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-[#001f3f] mb-3 sm:mb-4 flex items-center gap-2">
                        <span>👥</span>
                        Mentorship & Growth Programs
                      </h3>
                      <div className="space-y-4">
                        {careerOpportunities
                          .filter((opp) => opp.type === "mentorship")
                          .map((program) => (
                            <div
                              key={program.id}
                              className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 sm:p-6 border border-gray-200/50 hover:border-[#d4af37] transition-all duration-300 group hover:-translate-y-1"
                            >
                              <h4 className="font-bold text-[#001f3f] text-base sm:text-lg mb-1">
                                {program.position}
                              </h4>
                              <p className="text-gray-600 text-sm mb-2">
                                {program.company}
                              </p>
                              <p className="text-gray-500 text-xs mb-3">
                                Posted: {program.posted}
                              </p>
                              <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                                {program.description}
                              </p>
                              <div className="bg-gradient-to-r from-gray-50 to-purple-50/50 p-2 sm:p-3 rounded-lg mb-3">
                                <p className="text-xs text-[#001f3f] font-medium">
                                  👥 Led by: {program.alumni}
                                </p>
                              </div>
                              <button 
                                onClick={() => handleModalAction('mentorshipJoin', program)}
                                className="w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                              >
                                Join Program
                              </button>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-gray-50 to-blue-50/50 p-4 sm:p-6 rounded-xl border-l-4 border-[#d4af37] shadow-sm">
                    <h3 className="font-bold text-[#001f3f] mb-2 sm:mb-3 text-lg flex items-center gap-2">
                      <span>🎯</span>
                      Newton Career Success Services
                    </h3>
                    <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base leading-relaxed">
                      As a Newton alumnus, you have lifetime access to career resources that helped thousands of graduates succeed:
                    </p>
                    <ul className="list-disc pl-5 space-y-1 sm:space-y-2 text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">
                      <li>Resume and cover letter reviews by industry experts</li>
                      <li>Interview preparation with alumni hiring managers</li>
                      <li>Career counseling and transition support</li>
                      <li>Exclusive job board with alumni-preferred employers</li>
                      <li>Industry-specific networking events</li>
                      <li>Entrepreneurship support and startup resources</li>
                    </ul>
                    <button 
                      onClick={() => handleModalAction('careerPortal')}
                      className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      Access Career Success Portal
                    </button>
                  </div>
                </section>
              </div>
            )}

            {/* Enhanced Notable Alumni Section */}
            {activeTab === "profiles" && (
              <div className="space-y-6 sm:space-y-8">
                <section className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-2 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#dc3545] to-[#e83e8c] rounded-lg flex items-center justify-center">
                      <span className="text-lg text-white">👥</span>
                    </div>
                    Meet Our Success Stories
                  </h2>
                  <p className="text-gray-600 mb-6 sm:mb-8 text-base sm:text-lg leading-relaxed">
                    Discover how Newton graduates are making remarkable impacts across industries,
                    building businesses, and leading innovation worldwide.
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
                    {notableAlumni.map((alumnus) => (
                      <div
                        key={alumnus.id}
                        className="bg-gradient-to-br from-white to-gray-50/50 rounded-xl p-4 sm:p-6 border border-gray-200/50 hover:border-[#d4af37] transition-all duration-300 group hover:-translate-y-1 cursor-pointer"
                        onClick={() => setExpandedProfile(expandedProfile === alumnus.id ? null : alumnus.id)}
                      >
                        <div className="flex justify-between items-start mb-3 sm:mb-4">
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-[#001f3f] group-hover:text-[#0f3a6b] transition-colors">
                              {alumnus.name}
                            </h3>
                            <p className="text-gray-600 text-sm">
                              {alumnus.program}, Class of {alumnus.graduationYear}
                            </p>
                          </div>
                          <div className="bg-gradient-to-br from-[#001f3f] to-[#0f3a6b] text-white rounded-xl w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center text-xl sm:text-2xl shadow-lg ml-3 flex-shrink-0 group-hover:scale-110 transition-transform">
                            {alumnus.photo}
                          </div>
                        </div>

                        <p className="text-[#001f3f] font-medium mb-2 sm:mb-3 bg-gray-50/50 p-2 sm:p-3 rounded-lg text-sm sm:text-base border border-gray-200/50">
                          {alumnus.currentPosition}
                        </p>

                        <div className="mb-3 sm:mb-4">
                          <h4 className="text-sm font-medium text-gray-600 mb-1 sm:mb-2 flex items-center gap-1">
                            <span>📖</span>
                            Journey
                          </h4>
                          <p className="text-gray-600 text-sm italic bg-gray-50/50 p-2 sm:p-3 rounded-lg border border-gray-200/50 leading-relaxed">
                            {alumnus.story}
                          </p>
                        </div>

                        <h4 className="text-sm font-medium text-gray-600 mb-1 sm:mb-2 flex items-center gap-1">
                          <span>🏆</span>
                          Notable Achievements
                        </h4>
                        <ul className="list-disc pl-4 sm:pl-5 space-y-1 text-gray-600 mb-3 sm:mb-4">
                          {alumnus.achievements.map((achievement, index) => (
                            <li key={index} className="text-xs sm:text-sm leading-relaxed">{achievement}</li>
                          ))}
                        </ul>

                        <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white p-2 sm:p-3 rounded-lg mb-3 sm:mb-4">
                          <p className="text-xs font-medium flex items-center gap-1">
                            <span>🌟</span>
                            Impact: {alumnus.impact}
                          </p>
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedProfile(expandedProfile === alumnus.id ? null : alumnus.id);
                          }}
                          className="text-[#d4af37] hover:text-[#c19b2e] text-sm font-semibold transition-colors flex items-center gap-1 group"
                        >
                          {expandedProfile === alumnus.id ? "Show Less" : "Read Full Success Story"}
                          <span className="transform transition-transform group-hover:translate-x-1">
                            {expandedProfile === alumnus.id ? "↑" : "→"}
                          </span>
                        </button>

                        {expandedProfile === alumnus.id && (
                          <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-200/50">
                            <button 
                              onClick={() => handleModalAction('connectMentor', alumnus)}
                              className="w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                            >
                              Connect for Mentorship
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

                <section className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-4 sm:mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-lg flex items-center justify-center">
                      <span className="text-lg">🌟</span>
                    </div>
                    Share Your Success Journey
                  </h2>
                  <p className="text-gray-600 mb-4 sm:mb-6 text-base sm:text-lg leading-relaxed">
                    Your story could inspire the next generation of Newton graduates.
                    Nominate yourself or a fellow alumnus for our Alumni Spotlight and help us showcase the incredible impact of Newton education.
                  </p>
                  <button 
                    onClick={() => handleModalAction('shareStory')}
                    className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                  >
                    Share Your Success Story
                  </button>
                </section>
              </div>
            )}
          </div>

          {/* Enhanced Contact Section */}
          <div className="max-w-7xl mx-auto mt-12 sm:mt-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl shadow-xl p-6 sm:p-8 text-white hover:shadow-2xl transition-all duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-lg flex items-center justify-center">
                    <span className="text-lg">🎓</span>
                  </div>
                  Newton Alumni Success Center
                </h2>
                <p className="mb-4 sm:mb-6 text-gray-200 text-sm sm:text-base leading-relaxed">
                  Connect with us to share your success story, mentor students, or explore ways to give back to the Newton community.
                </p>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3 text-[#ffd700] flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <span className="text-sm sm:text-base">+254 712 345 679</span>
                  </div>
                  <div className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3 text-[#ffd700] flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="text-sm sm:text-base">alumni@newton-ke.ac.ke</span>
                  </div>
                  <div className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3 text-[#ffd700] flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span className="text-sm sm:text-base">Success Center, Administration Building</span>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 sm:p-6 rounded-xl shadow-lg">
                <h3 className="font-bold text-lg mb-3 sm:mb-4">Join Our Success Network</h3>
                <div className="flex flex-wrap gap-2 sm:gap-4 mb-4 sm:mb-6">
                  {[
                    { icon: "Facebook", path: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" },
                    { icon: "Twitter", path: "M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" },
                    { icon: "LinkedIn", path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" },
                    { icon: "Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" }
                  ].map((social, index) => (
                    <a
                      key={index}
                      href="#"
                      className="bg-white/20 backdrop-blur-sm text-[#ffd700] h-8 w-8 sm:h-10 sm:w-10 rounded-full flex items-center justify-center hover:bg-[#ffd700] hover:text-[#001f3f] transition-all duration-300 transform hover:scale-110"
                    >
                      <svg className="h-3 w-3 sm:h-4 sm:w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d={social.path} />
                      </svg>
                    </a>
                  ))}
                </div>
                <button 
                  onClick={() => handleModalAction('joinDirectory')}
                  className="w-full bg-[#ffd700] hover:bg-[#ffed4e] text-[#001f3f] px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                >
                  Join Success Directory
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Render Active Modal */}
        {renderModal()}
      </div>
    );
  };

export default AlumniPage;