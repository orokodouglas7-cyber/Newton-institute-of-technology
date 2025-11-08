import { useState, useEffect } from 'react';

const StudentOrganizations = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedOrg, setSelectedOrg] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [modalData, setModalData] = useState(null);

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Student Organizations Data
  const organizations = [
    {
      id: 1,
      name: 'Student Government Association',
      acronym: 'SGA',
      description: 'The official voice of the student body, representing student interests in institutional decisions and policy-making.',
      mission: 'To advocate for student rights, enhance campus life, and foster communication between students and administration.',
      members: 15,
      president: 'Douglas Juma',
      email: 'newtoninstituteoftechnology@gmail.com',
      meetings: 'Every Tuesday, 4 PM',
      achievements: [
        'Successfully advocated for extended library hours',
        'Organized campus-wide mental health awareness campaign',
        'Launched student feedback platform'
      ],
      focusAreas: ['Advocacy', 'Policy', 'Student Rights', 'Campus Improvement'],
      icon: '🗳️',
      color: 'from-blue-600 to-indigo-700',
      gradient: 'bg-gradient-to-r from-blue-600 to-indigo-700',
      joinInfo: 'Open to all students. Attend our Tuesday meetings or email newtoninstituteoftechnology@gmail.com to get involved in campus governance and policy-making.'
    },
    {
      id: 2,
      name: 'Tech & Innovation Council',
      acronym: 'TIC',
      description: 'Promoting technology education, innovation, and digital transformation across campus.',
      mission: 'To foster tech literacy, support student projects, and bridge the gap between academia and industry.',
      members: 18,
      president: 'Osiemo Michael',
      email: 'newtoninstituteoftechnology@gmail.com',
      meetings: 'Every Wednesday, 5 PM',
      achievements: [
        'Organized annual hackathon with 200+ participants',
        'Launched coding mentorship program',
        'Established tech resource library'
      ],
      focusAreas: ['Technology', 'Innovation', 'Digital Skills', 'Projects'],
      icon: '💻',
      color: 'from-green-600 to-emerald-700',
      gradient: 'bg-gradient-to-r from-green-600 to-emerald-700',
      joinInfo: 'Perfect for tech enthusiasts! Join our Wednesday sessions to work on projects, attend workshops, and connect with industry professionals.'
    },
    {
      id: 3,
      name: 'Campus Life Committee',
      acronym: 'CLC',
      description: 'Focused on enhancing student life through events, activities, and campus improvements.',
      mission: 'To create vibrant campus experiences and improve student facilities and services.',
      members: 20,
      president: 'Grace Omondi',
      email: 'newtoninstituteoftechnology@gmail.com',
      meetings: 'Every Thursday, 5 PM',
      achievements: [
        'Organized annual cultural festival',
        'Renovated student lounge areas',
        'Launched campus wellness program'
      ],
      focusAreas: ['Events', 'Facilities', 'Student Activities', 'Community Building'],
      icon: '🎉',
      color: 'from-purple-600 to-violet-700',
      gradient: 'bg-gradient-to-r from-purple-600 to-violet-700',
      joinInfo: 'Love planning events? Join us Thursdays to help organize campus activities, improve facilities, and build community spirit.'
    }
  ];

  // Student Representatives Data
  const studentRepresentatives = [
    {
      id: 1,
      name: 'Douglas Juma',
      role: 'President of Student Council',
      organization: 'Student Government Association',
      program: 'Full Stack Software Development',
      bio: 'As Student Council President, I lead our efforts to amplify student voices and drive positive change across campus. My full-stack development skills help me create digital solutions that enhance student engagement and streamline campus processes.',
      achievements: [
        'Led digital transformation of student governance',
        'Implemented student feedback collection platform',
        'Increased student participation in elections by 60%',
        'Developed campus-wide event management system'
      ],
      skills: ['React', 'Node.js', 'JavaScript', 'Express', 'MongoDB', 'Leadership'],
      projects: [
        'Student Governance Platform',
        'Digital Voting System',
        'Campus Event Manager'
      ],
      email: 'newtoninstituteoftechnology@gmail.com',
      github: 'sarah-chen-lead',
      linkedin: 'sarah-chen-sga',
      image: '/images/sarah-chen.jpg',
      quote: 'Leadership is about empowering every student voice and turning ideas into action.',
      roleIcon: '👑',
      contactInfo: 'Contact me about: Student governance issues, policy suggestions, campus initiatives, or to share your ideas for improving student life.'
    },
    {
      id: 2,
      name: 'Osiemo Michael',
      role: 'Tech Representative',
      organization: 'Tech & Innovation Council',
      program: 'Full Stack Software Development',
      bio: 'As Tech Representative, I bridge the gap between technology and student needs. I lead initiatives that bring innovative digital solutions to campus challenges while mentoring fellow students in full-stack development.',
      achievements: [
        'Developed campus system for student feedback collection',
        'Led coding bootcamp for 200+ students',
        'Created real-time collaboration platform',
        'Established tech mentorship program'
      ],
      skills: ['TypeScript', 'React', 'Express', 'Leadership', 'MongoDB', 'AWS'],
      projects: [
        'Campus Navigation App',
        'Student Collaboration Platform',
        'Tech Learning Portal'
      ],
      email: 'newtoninstituteoftechnology@gmail.com',
      github: 'ryan-mitchell-dev',
      linkedin: 'ryan-mitchell-tech',
      image: '/images/ryan-mitchell.jpg',
      quote: 'Technology should serve people, and as developers, we build bridges to better education.',
      roleIcon: '💻',
      contactInfo: 'Contact me about: Tech projects, coding mentorship, software development opportunities, or tech-related campus improvements.'
    },
    {
      id: 3,
      name: 'Saumu Mohamed',
      role: 'Deputy President',
      organization: 'Student Government Association',
      program: 'Full Stack Software Development',
      bio: 'As Deputy President, I support campus-wide initiatives while focusing on student advocacy and community building. My technical background helps me develop systems that make student government more accessible and effective.',
      achievements: [
        'Streamlined student complaint resolution system',
        'Developed alumni-student networking platform',
        'Increased club funding transparency',
        'Created digital suggestion box system'
      ],
      skills: ['JavaScript', 'Express', 'NodeJS', 'MongoDB', 'Leadership'],
      projects: [
        'Student Advocacy Platform',
        'Alumni Connect System',
        'Club Management Portal'
      ],
      email: 'newtoninstituteoftechnology@gmail.com',
      github: 'alex-rodriguez-fs',
      linkedin: 'alex-rodriguez-dev',
      image: '/images/alex-rodriguez.jpg',
      quote: 'Great leadership means listening first, then building solutions that serve every student.',
      roleIcon: '🌟',
      contactInfo: 'Contact me about: Student advocacy issues, community building ideas, club support, or general campus concerns.'
    }
  ];

  // Leadership Opportunities
  const leadershipOpportunities = [
    {
      title: 'Student Governance',
      roles: ['President', 'Deputy President', 'Committee Chair'],
      description: 'Lead student government initiatives, represent student interests, and drive campus-wide changes.',
      benefits: ['Leadership development', 'Policy influence', 'Community impact'],
      icon: '🏛️',
      joinInfo: 'Elections held each April. Committee positions open throughout the year. No prior experience required - training provided!'
    },
    {
      title: 'Tech Leadership',
      roles: ['Tech Representative', 'Project Lead', 'Developer Advocate'],
      description: 'Drive digital innovation, lead technical projects, and bridge technology with student needs.',
      benefits: ['Technical leadership', 'Project management', 'Industry connections'],
      icon: '💻',
      joinInfo: 'Open to all skill levels! Join ongoing projects or propose new ones. Weekly coding sessions and mentorship available.'
    },
    {
      title: 'Advocacy & Participation',
      roles: ['Class Representative', 'Event Coordinator', 'Student Advocate'],
      description: 'Amplify student voices, organize campus activities, and ensure inclusive participation.',
      benefits: ['Advocacy skills', 'Community building', 'Networking'],
      icon: '🤝',
      joinInfo: 'Flexible commitment levels. Perfect for students wanting to make impact without major time commitment.'
    }
  ];

  // Modal handlers
  const handleJoinOrganization = (org) => {
    setActiveModal('joinOrganization');
    setModalData(org);
  };

  const handleGetInvolved = () => {
    setActiveModal('getInvolved');
  };

  const handleContactRep = (rep) => {
    setActiveModal('contactRep');
    setModalData(rep);
  };

  const handleExploreOrganizations = () => {
    setActiveModal('exploreOrganizations');
  };

  const closeModal = () => {
    setActiveModal(null);
    setModalData(null);
  };

  // Modal content components
  const JoinOrganizationModal = ({ org }) => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-white">{org.icon}</span>
        </div>
        <h3 className="text-xl font-bold text-[#001f3f] mb-2">Join {org.name}</h3>
        <p className="text-gray-600 text-sm">{org.joinInfo}</p>
      </div>
      
      <div className="bg-blue-50 rounded-xl p-4">
        <h4 className="font-semibold text-[#001f3f] mb-2 text-sm">Next Steps:</h4>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            <span>Attend our next meeting: <strong>{org.meetings}</strong></span>
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            <span>Email us at: <strong>{org.email}</strong></span>
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            <span>No application required - just show up!</span>
          </li>
        </ul>
      </div>

      <div className="flex gap-3 pt-2">
        <a 
          href={`mailto:${org.email}?subject=Joining ${org.acronym}&body=Hello, I'm interested in joining ${org.name}!`}
          className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl text-center"
        >
          Email to Join
        </a>
        <button 
          onClick={closeModal}
          className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300"
        >
          Close
        </button>
      </div>
    </div>
  );

  const GetInvolvedModal = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-white">🎯</span>
        </div>
        <h3 className="text-xl font-bold text-[#001f3f] mb-2">Get Involved Today!</h3>
        <p className="text-gray-600 text-sm">
          Ready to make a difference? Here's how you can get started with student organizations:
        </p>
      </div>
      
      <div className="space-y-4">
        <div className="bg-green-50 rounded-xl p-4">
          <h4 className="font-semibold text-[#001f3f] mb-2 text-sm">Quick Start Guide:</h4>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <span className="text-blue-500">1.</span>
              <span><strong>Explore Organizations</strong> - Find your perfect fit</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-500">2.</span>
              <span><strong>Attend a Meeting</strong> - No commitment required</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-500">3.</span>
              <span><strong>Start Participating</strong> - Join projects and events</span>
            </li>
          </ul>
        </div>

        <div className="bg-yellow-50 rounded-xl p-4">
          <h4 className="font-semibold text-[#001f3f] mb-2 text-sm">Need Help Choosing?</h4>
          <p className="text-sm text-gray-700">
            Contact our Student Activities Office at <strong>newtoninstituteoftechnology@gmail.com</strong> for personalized guidance.
          </p>
        </div>
      </div>

      <button 
        onClick={closeModal}
        className="w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl"
      >
        Start Your Journey
      </button>
    </div>
  );

  const ContactRepModal = ({ rep }) => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-white">{rep.roleIcon}</span>
        </div>
        <h3 className="text-xl font-bold text-[#001f3f] mb-2">Contact {rep.name}</h3>
        <p className="text-gray-600 text-sm">{rep.contactInfo}</p>
      </div>
      
      <div className="space-y-4">
        <div className="bg-blue-50 rounded-xl p-4">
          <h4 className="font-semibold text-[#001f3f] mb-2 text-sm">Best Ways to Connect:</h4>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <span className="text-green-500">📧</span>
              <span><strong>Email:</strong> {rep.email} (Response within 24-48 hours)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500">💼</span>
              <span><strong>Office Hours:</strong> Tuesdays & Thursdays, 2-4 PM</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500">🤝</span>
              <span><strong>Quick Questions:</strong> Catch them after organization meetings</span>
            </li>
          </ul>
        </div>

        <div className="flex gap-2">
          <a 
            href={`https://github.com/${rep.github}`}
            className="flex-1 bg-gray-800 text-white py-2 rounded text-center text-sm font-medium hover:bg-gray-900 transition-colors shadow-md hover:shadow-lg"
          >
            View GitHub
          </a>
          <a 
            href={`https://linkedin.com/in/${rep.linkedin}`}
            className="flex-1 bg-blue-600 text-white py-2 rounded text-center text-sm font-medium hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
          >
            View LinkedIn
          </a>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <a 
          href={`mailto:${rep.email}?subject=Campus Inquiry&body=Hello ${rep.name.split(' ')[0]},`}
          className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl text-center"
        >
          Send Email
        </a>
        <button 
          onClick={closeModal}
          className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300"
        >
          Close
        </button>
      </div>
    </div>
  );

  const ExploreOrganizationsModal = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-white">🔍</span>
        </div>
        <h3 className="text-xl font-bold text-[#001f3f] mb-2">Explore All Organizations</h3>
        <p className="text-gray-600 text-sm">
          Discover the perfect student organization for your interests and goals:
        </p>
      </div>
      
      <div className="space-y-4">
        {organizations.map((org) => (
          <div key={org.id} className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all duration-300 cursor-pointer group hover:shadow-md"
               onClick={() => { setSelectedOrg(org); closeModal(); }}>
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 ${org.gradient} rounded-xl flex items-center justify-center text-white text-lg shadow-md`}>
                {org.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-[#001f3f] text-sm group-hover:text-[#0f3a6b] transition-colors">{org.name}</h4>
                <p className="text-gray-600 text-xs line-clamp-2">{org.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-green-50 rounded-xl p-4">
        <p className="text-sm text-gray-700 text-center">
          <strong>Can't decide?</strong> Attend multiple organization meetings to find your best fit!
        </p>
      </div>

      <button 
        onClick={closeModal}
        className="w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl"
      >
        Start Exploring
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 py-8 px-4 sm:px-6 lg:px-8 pb-24 sm:pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl mb-4 sm:mb-6 shadow-lg">
            <span className="text-2xl sm:text-3xl">👥</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#001f3f] mb-3 sm:mb-4">
            Student Organizations
          </h1>
          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] mx-auto mb-4 sm:mb-6 rounded-full"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            The collective voice of students in shaping campus life. Where leadership meets advocacy, 
            and participation drives meaningful change in our academic community.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-8">
          {[
            { id: 'overview', name: 'Overview', icon: '🏛️', color: 'from-[#001f3f] to-[#0f3a6b]' },
            { id: 'organizations', name: 'Organizations', icon: '👥', color: 'from-[#001f3f] to-[#1e4a7a]' },
            { id: 'leadership', name: 'Leadership', icon: '🌟', color: 'from-[#d4af37] to-[#ffed4e]' },
            { id: 'representatives', name: 'Representatives', icon: '💼', color: 'from-[#001f3f] to-[#0f3a6b]' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                activeTab === tab.id
                  ? `bg-gradient-to-r ${tab.color} text-white shadow-xl -translate-y-0.5`
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md hover:shadow-lg border border-gray-200'
              }`}
            >
              <span className="text-base sm:text-lg">{tab.icon}</span>
              <span className="text-sm sm:text-base whitespace-nowrap">{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6 sm:space-y-8">
            {/* Mission Statement */}
            <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white text-center shadow-xl hover:shadow-2xl transition-all duration-300">
              <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Amplifying Student Voices</h2>
              <p className="text-blue-100 text-sm sm:text-base max-w-4xl mx-auto leading-relaxed">
                Student organizations are the heartbeat of campus life, where leadership transforms into action, 
                advocacy creates change, and participation builds community. Together, we shape the Newton experience.
              </p>
            </div>

            {/* Key Impact Areas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {[
                {
                  icon: '🗣️',
                  title: 'Collective Advocacy',
                  description: 'Student representatives championing your interests and driving institutional change.',
                  stats: '25+ Policies Influenced'
                },
                {
                  icon: '🚀',
                  title: 'Student Leadership',
                  description: 'Developing tomorrow leaders through hands-on governance and project leadership.',
                  stats: '50+ Student Leaders'
                },
                {
                  icon: '🤝',
                  title: 'Active Participation',
                  description: 'Creating inclusive spaces where every student can contribute and make a difference.',
                  stats: '85% Student Engagement'
                }
              ].map((area, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 sm:p-6 shadow-lg border border-gray-200/50 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">{area.icon}</div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#001f3f] mb-2 sm:mb-3">{area.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">{area.description}</p>
                  <div className="bg-gray-100 text-[#001f3f] px-3 py-1 rounded-full text-xs sm:text-sm font-medium">
                    {area.stats}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg border border-gray-200/50">
              <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-4 sm:mb-6 text-center">Our Collective Impact</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center">
                {[
                  { number: '3', label: 'Major Organizations', icon: '🏛️' },
                  { number: '50+', label: 'Student Leaders', icon: '🌟' },
                  { number: '500+', label: 'Students Represented', icon: '🎓' },
                  { number: '15+', label: 'Campus Initiatives', icon: '🚀' }
                ].map((stat, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-3 sm:p-4 hover:bg-gray-100 transition-all duration-300 hover:scale-105">
                    <div className="text-xl sm:text-2xl mb-1 sm:mb-2">{stat.icon}</div>
                    <div className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-1">{stat.number}</div>
                    <div className="text-xs sm:text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Organizations Tab */}
        {activeTab === 'organizations' && (
          <div className="space-y-6 sm:space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              {organizations.map((org) => (
                <div 
                  key={org.id}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group hover:-translate-y-1"
                  onClick={() => setSelectedOrg(org)}
                >
                  <div className={`${org.gradient} p-5 sm:p-6 text-white relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="relative flex items-center gap-3 sm:gap-4">
                      <div className="text-2xl sm:text-3xl drop-shadow-lg">{org.icon}</div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg sm:text-xl font-bold truncate drop-shadow-md">{org.name}</h3>
                        <p className="text-blue-100 opacity-90 text-sm drop-shadow-sm">{org.acronym}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 sm:p-6">
                    <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4 leading-relaxed line-clamp-3">
                      {org.description}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
                      <div className="text-center">
                        <div className="text-xl sm:text-2xl font-bold text-[#001f3f]">{org.members}</div>
                        <div className="text-xs sm:text-sm text-gray-600">Members</div>
                      </div>
                      <div className="text-center">
                        <div className="text-base sm:text-lg font-bold text-[#001f3f] truncate">
                          {org.president.split(' ')[0]}
                        </div>
                        <div className="text-xs sm:text-sm text-gray-600">President</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
                      {org.focusAreas.slice(0, 3).map((area, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 px-2 sm:px-3 py-1 rounded-full text-xs font-medium">
                          {area}
                        </span>
                      ))}
                    </div>

                    <button 
                      className="w-full bg-gray-100 text-[#001f3f] py-2.5 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 group-hover:bg-[#001f3f] group-hover:text-white text-sm sm:text-base shadow-md hover:shadow-lg"
                    >
                      Learn More
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Leadership Tab */}
        {activeTab === 'leadership' && (
          <div className="space-y-6 sm:space-y-8">
            {/* Introduction */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-lg border border-gray-200/50 text-center">
              <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-3 sm:mb-4">Develop Your Leadership Potential</h2>
              <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
                Student organizations provide unparalleled opportunities to develop essential leadership skills, 
                collaborate with peers, advocate for change, and make a meaningful impact on campus life.
              </p>
            </div>

            {/* Leadership Opportunities */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {leadershipOpportunities.map((opportunity, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="text-3xl mb-3 sm:mb-4 text-center">{opportunity.icon}</div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#001f3f] mb-3 sm:mb-4 text-center">{opportunity.title}</h3>
                  
                  <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
                    {opportunity.roles.map((role, roleIndex) => (
                      <div key={roleIndex} className="flex items-center gap-2">
                        <span className="text-[#d4af37] text-sm">•</span>
                        <span className="text-gray-700 text-sm sm:text-base">{role}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">
                    {opportunity.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-[#001f3f] text-xs sm:text-sm">Key Benefits:</h4>
                    {opportunity.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                        <span className="text-green-500 text-sm">✓</span>
                        {benefit}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-xs text-blue-700 text-center">
                      {opportunity.joinInfo}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl sm:rounded-3xl p-5 sm:p-8 text-white text-center shadow-xl hover:shadow-2xl transition-all duration-300">
              <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Ready to Lead & Make a Difference?</h3>
              <p className="text-blue-100 text-sm sm:text-base mb-4 sm:mb-6 max-w-2xl mx-auto">
                Join a student organization today and start developing the leadership skills that will 
                benefit you throughout your academic and professional journey while making real impact.
              </p>
              <button 
                onClick={handleGetInvolved}
                className="bg-[#ffd700] text-[#001f3f] px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl font-bold hover:bg-[#ffed4e] transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base"
              >
                Get Involved Today
              </button>
            </div>
          </div>
        )}

        {/* Representatives Tab */}
        {activeTab === 'representatives' && (
          <div className="space-y-6 sm:space-y-8">
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-3 sm:mb-4">Meet Your Student Leadership</h2>
              <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
                These dedicated full-stack developer students are leading our campus community, 
                advocating for your interests, and driving positive change through technology and leadership.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {studentRepresentatives.map((rep) => (
                <div key={rep.id} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] p-4 sm:p-6 text-white text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="relative">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-full mx-auto mb-3 sm:mb-4 flex items-center justify-center text-xl sm:text-2xl shadow-lg">
                        {rep.roleIcon}
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold mb-1 drop-shadow-md">{rep.name}</h3>
                      <p className="text-blue-100 text-xs sm:text-sm drop-shadow-sm">{rep.role}</p>
                    </div>
                  </div>
                  
                  <div className="p-4 sm:p-6">
                    <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-600">Program:</span>
                        <span className="font-medium text-[#001f3f] text-right">{rep.program}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-600">Year:</span>
                        <span className="font-medium">{rep.year}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-600">Organization:</span>
                        <span className="font-medium text-[#001f3f] text-right">{rep.organization}</span>
                      </div>
                    </div>

                    <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed line-clamp-3">
                      {rep.bio}
                    </p>

                    {/* Tech Skills */}
                    <div className="mb-3 sm:mb-4">
                      <h4 className="font-semibold text-[#001f3f] text-xs sm:text-sm mb-1 sm:mb-2">Tech Stack:</h4>
                      <div className="flex flex-wrap gap-1">
                        {rep.skills.map((skill, index) => (
                          <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium shadow-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Achievements */}
                    <div className="space-y-1 sm:space-y-2 mb-3 sm:mb-4">
                      <h4 className="font-semibold text-[#001f3f] text-xs sm:text-sm">Leadership Impact:</h4>
                      {rep.achievements.slice(0, 2).map((achievement, index) => (
                        <div key={index} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600">
                          <span className="text-[#d4af37] mt-0.5 sm:mt-1 text-xs">•</span>
                          <span className="flex-1">{achievement}</span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-gray-50 rounded-lg p-3 sm:p-4 mb-3 sm:mb-4">
                      <p className="text-xs sm:text-sm text-gray-700 italic text-center">"{rep.quote}"</p>
                    </div>

                    {/* Contact Info */}
                    <div className="mb-3 sm:mb-4 p-3 bg-green-50 rounded-lg">
                      <p className="text-xs text-green-700 text-center">
                        {rep.contactInfo}
                      </p>
                    </div>

                    {/* Social Links */}
                    <div className="flex gap-2 mb-3 sm:mb-4">
                      <a 
                        href={`https://github.com/${rep.github}`}
                        className="flex-1 bg-gray-800 text-white py-2 rounded text-center text-xs sm:text-sm font-medium hover:bg-gray-900 transition-all duration-300 shadow-md hover:shadow-lg"
                      >
                        GitHub
                      </a>
                      <a 
                        href={`https://linkedin.com/in/${rep.linkedin}`}
                        className="flex-1 bg-blue-600 text-white py-2 rounded text-center text-xs sm:text-sm font-medium hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg"
                      >
                        LinkedIn
                      </a>
                    </div>

                    <button 
                      onClick={() => handleContactRep(rep)}
                      className="block w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-2.5 rounded-xl text-center font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base"
                    >
                      Contact {rep.name.split(' ')[0]}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Organization Detail Modal */}
        {selectedOrg && (
          <div 
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3 sm:p-4 backdrop-blur-sm"
            onClick={() => setSelectedOrg(null)}
          >
            <div 
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scaleIn shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 sm:p-6">
                <div className="flex justify-between items-start mb-4 sm:mb-6">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 ${selectedOrg.gradient} rounded-2xl flex items-center justify-center text-xl sm:text-2xl text-white shadow-lg`}>
                      {selectedOrg.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] truncate">{selectedOrg.name}</h2>
                      <p className="text-gray-600 text-sm sm:text-base">{selectedOrg.acronym}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedOrg(null)}
                    className="flex-shrink-0 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
                  <div className="space-y-4 sm:space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-[#001f3f] mb-2 sm:mb-3">About</h3>
                      <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{selectedOrg.description}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-[#001f3f] mb-2 sm:mb-3">Mission</h3>
                      <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{selectedOrg.mission}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-[#001f3f] mb-2 sm:mb-3">Focus Areas</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedOrg.focusAreas.map((area, index) => (
                          <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium shadow-sm">
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 sm:space-y-6">
                    <div className="bg-gray-50 rounded-xl p-4 sm:p-5">
                      <h3 className="text-lg font-semibold text-[#001f3f] mb-3 sm:mb-4">Organization Details</h3>
                      <div className="space-y-2 sm:space-y-3 text-sm sm:text-base">
                        <div className="flex justify-between">
                          <span className="text-gray-600">President:</span>
                          <span className="font-medium">{selectedOrg.president}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Members:</span>
                          <span className="font-medium">{selectedOrg.members} students</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Meetings:</span>
                          <span className="font-medium">{selectedOrg.meetings}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Contact:</span>
                          <a href={`mailto:${selectedOrg.email}`} className="text-blue-600 hover:underline font-medium">
                            {selectedOrg.email}
                          </a>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-[#001f3f] mb-2 sm:mb-3">Recent Achievements</h3>
                      <ul className="space-y-1 sm:space-y-2">
                        {selectedOrg.achievements.map((achievement, index) => (
                          <li key={index} className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                            <span className="text-[#d4af37] mt-1 text-sm">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-700 text-center mb-3">
                        {selectedOrg.joinInfo}
                      </p>
                      <button 
                        onClick={() => handleJoinOrganization(selectedOrg)}
                        className="w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base"
                      >
                        Join This Organization
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Modals */}
        {activeModal && (
          <div 
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3 sm:p-4 backdrop-blur-sm"
            onClick={closeModal}
          >
            <div 
              className="bg-white rounded-2xl max-w-md w-full p-6 animate-scaleIn shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {activeModal === 'joinOrganization' && <JoinOrganizationModal org={modalData} />}
              {activeModal === 'getInvolved' && <GetInvolvedModal />}
              {activeModal === 'contactRep' && <ContactRepModal rep={modalData} />}
              {activeModal === 'exploreOrganizations' && <ExploreOrganizationsModal />}
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-center mt-8 sm:mt-12 shadow-lg hover:shadow-2xl transition-all duration-300">
          <h2 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-3 sm:mb-4">Your Voice Matters</h2>
          <p className="text-[#001f3f] text-sm sm:text-base mb-4 sm:mb-6 max-w-2xl mx-auto">
            Join our student organizations and help shape the future of our campus community. 
            Whether through leadership, advocacy, or participation, your contribution makes a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <button 
              onClick={() => handleJoinOrganization(organizations[0])}
              className="bg-[#001f3f] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl font-bold hover:bg-[#0f3a6b] transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base"
            >
              Join Student Government
            </button>
            <button 
              onClick={handleExploreOrganizations}
              className="bg-white text-[#001f3f] px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 border border-[#001f3f] shadow-lg hover:shadow-xl text-sm sm:text-base"
            >
              Explore All Organizations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentOrganizations;