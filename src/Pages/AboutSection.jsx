import { FaQuoteLeft, FaMapMarkerAlt, FaEnvelope, FaPhone, FaGlobe, FaUserTie, FaBullseye, FaBook, FaCode, FaServer, FaDatabase, FaReact, FaNodeJs, FaShieldAlt, FaLightbulb, FaHandsHelping, FaBalanceScale, FaUsers, FaFlask } from 'react-icons/fa';
import React from 'react';
import campusImage from '../assets/campus-image.jpg';
import MapSection from '../Components/Contact/MapSection.jsx';
import student1Image from '../assets/student1.jpeg';
import alumni1Image from '../assets/alumni1.jpeg';
import partner1Image from '../assets/partner1.png';
import backgroundImage from '../assets/hero contact.jpg';

const About = () => {
    return (
        <div className="min-h-screen bg-[#F8F9FA] overflow-x-hidden w-full">
            {/* Hero Section - Fixed overflow */}
            <div className="relative text-white py-6 px-4 text-center w-full">
                <figure className="absolute inset-0 z-0 m-0 overflow-hidden">
                    <img
                        src={backgroundImage}
                        alt="N.I.T Campus background"
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                    />
                    <div className="absolute inset-0 bg-[#001f3f]/80 mix-blend-multiply"></div>
                </figure>

                <div className="max-w-4xl mx-auto relative z-10 px-4 w-full">
                    <h1 className="text-3xl md:text-5xl font-bold mb-4 break-words">
                        About <span className="text-yellow-400">N.I.T</span>
                    </h1>
                    <p className="text-lg md:text-2xl mb-8 break-words">
                        Learn about our mission, vision, and the journey that makes Newton Institute of Technology a hub of innovation and growth.
                    </p>
                </div>
            </div>

            {/* Our Story - Fixed responsive issues */}
            <section className="py-16 bg-white w-full">
                <div className="container mx-auto px-4 sm:px-6 w-full">
                    <div className="flex flex-col lg:flex-row items-center w-full">
                        <div className="lg:w-1/2 w-full mb-10 lg:mb-0">
                            <img
                                src={campusImage}
                                alt="NIT Campus"
                                className="rounded-lg shadow-xl w-full h-auto max-w-full"
                            />
                        </div>
                        <div className="lg:w-1/2 lg:pl-12 w-full px-4 lg:px-0">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#001f3f] mb-6 break-words">
                                <FaBook className="inline mr-3 text-[#d4af37]" />
                                Our Story
                            </h2>
                            <div className="space-y-4">
                                <p className="text-[#64748b] text-justify break-words">
                                    Founded in <span className="font-semibold">2023</span>, Newton Institute of Technology received official
                                    certification in <span className="font-semibold">May 2024</span> under
                                    <span className="font-semibold"> TVETA No. 0023</span>. The institution is accredited by
                                    <span className="font-semibold"> NTSA</span> for <span className="font-semibold">driving</span> and
                                    <span className="font-semibold"> plant operator training</span>, and by
                                    <span className="font-semibold"> NITA</span> for <span className="font-semibold">Hairdressing</span> and
                                    <span className="font-semibold"> ICT programs</span>.
                                </p>

                                <p className="text-[#64748b] text-justify break-words">
                                    Recognized for delivering advanced ICT training, the institute offers specialized programs in
                                    <span className="font-semibold"> Cyber Security</span>,
                                    <span className="font-semibold"> Full Stack Development</span>, and
                                    <span className="font-semibold"> Data Science</span>. Newton Institute of Technology is committed to
                                    <span className="font-semibold"> skill-based education</span> and continuously aligns its curriculum with
                                    <span className="font-semibold"> international standards</span>.
                                </p>

                                <p className="text-[#64748b] text-justify break-words">
                                    The institution proudly partners with global certification bodies such as
                                    <span className="font-semibold"> Cisco Networking Academy</span>,
                                    <span className="font-semibold"> CompTIA</span>, and
                                    <span className="font-semibold"> Microsoft Learn</span>, empowering students with
                                    industry-relevant knowledge and hands-on experience.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision - Fixed layout */}
            <section className="py-16 bg-[#F8F9FA] w-full">
                <div className="container mx-auto px-4 sm:px-6 w-full">
                    <h2 className="text-2xl md:text-3xl font-bold text-center text-[#001f3f] mb-12 md:mb-16 break-words">Our Purpose, Vision & Values</h2>

                    <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12 w-full">
                        {/* Mission */}
                        <div className="bg-white p-6 md:p-8 rounded-lg shadow-sm border border-[#E9ECEF] hover:shadow-md transition-shadow duration-300 w-full">
                            <div className="text-[#d4af37] mb-4">
                                <FaBullseye className="text-3xl md:text-4xl" />
                            </div>
                            <h3 className="text-xl md:text-2xl font-semibold mb-4 text-[#001f3f] break-words">Mission</h3>
                            <p className="text-[#64748b] break-words">
                                To provide a comprehensive and transformative training,
                                empowering individuals with the skills, knowledge and confidence
                                that they need to excel in their careers. We are dedicated to
                                fostering a culture of continuous learning, safety-awareness, and
                                professional growth.
                            </p>
                        </div>

                        {/* Vision */}
                        <div className="bg-white p-6 md:p-8 rounded-lg shadow-sm border border-[#E9ECEF] hover:shadow-md transition-shadow duration-300 w-full">
                            <div className="text-[#d4af37] mb-4">
                                <FaGlobe className="text-3xl md:text-4xl" />
                            </div>
                            <h3 className="text-xl md:text-2xl font-semibold mb-4 text-[#001f3f] break-words">Vision</h3>
                            <p className="text-[#64748b] break-words">
                                To be recognized as a premier technical institution that sets the standard for excellence in training,
                                producing skilled professionals who lead with safety, competence, and innovation.
                            </p>
                        </div>
                    </div>

                    {/* Core Values - Fixed responsiveness */}
                    <div className="bg-white p-6 md:p-8 rounded-lg shadow-sm border border-[#E9ECEF] hover:shadow-md transition-shadow duration-300 w-full">
                        <div className="text-[#d4af37] mb-4">
                            <FaGlobe className="text-3xl md:text-4xl" />
                        </div>

                        <h3 className="text-xl md:text-2xl font-semibold mb-6 text-[#001f3f] break-words">Core Values</h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 w-full">
                            <div className="flex items-center gap-3 p-3 hover:bg-[#F8F9FA] rounded-lg">
                                <FaGlobe className="text-lg md:text-xl text-[#001f3f]" />
                                <span className="text-[#64748b] break-words">Expertise</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 hover:bg-[#F8F9FA] rounded-lg">
                                <FaShieldAlt className="text-lg md:text-xl text-[#001f3f]" />
                                <span className="text-[#64748b] break-words">Safety</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 hover:bg-[#F8F9FA] rounded-lg">
                                <FaLightbulb className="text-lg md:text-xl text-[#001f3f]" />
                                <span className="text-[#64748b] break-words">Innovation</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 hover:bg-[#F8F9FA] rounded-lg">
                                <FaHandsHelping className="text-lg md:text-xl text-[#001f3f]" />
                                <span className="text-[#64748b] break-words">Empowerment</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 hover:bg-[#F8F9FA] rounded-lg">
                                <FaBalanceScale className="text-lg md:text-xl text-[#001f3f]" />
                                <span className="text-[#64748b] break-words">Ethics</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 hover:bg-[#F8F9FA] rounded-lg">
                                <FaUsers className="text-lg md:text-xl text-[#001f3f]" />
                                <span className="text-[#64748b] break-words">Community Engagement</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Leadership - Fixed responsiveness */}
            <section className="py-16 bg-white w-full">
                <div className="container mx-auto px-4 sm:px-6 w-full">
                    <h2 className="text-2xl md:text-3xl font-bold text-center text-[#001f3f] mb-8 md:mb-12 break-words">
                        <FaUserTie className="inline mr-3 text-[#d4af37]" />
                        Leadership
                    </h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 w-full">
                        {/* Director of Research */}
                        <div className="text-center bg-[#F8F9FA] p-4 md:p-6 rounded-lg shadow-sm border border-[#E9ECEF] hover:shadow-md transition-shadow duration-300 w-full">
                            <div className="text-[#d4af37] mb-4 flex justify-center">
                                <FaUserTie className="text-4xl md:text-5xl border-4 border-[#d4af37] rounded-full p-2 md:p-3" />
                            </div>
                            <h3 className="text-lg md:text-xl font-semibold text-[#001f3f] break-words"> ENG SIMON BARONGO</h3>
                            <p className="text-[#d4af37] mb-4 break-words">Director of Academics</p>
                            <div className="text-[#64748b] text-sm max-h-48 overflow-y-auto break-words px-2">
                                "For years, Newton Institute of
                                Technology has been committed to
                                educating responsible citizens and
                                future leaders for our society.
                                When you join the NIT community, you
                                begin a transformative journey—
                                academically, socially, and personally.
                                Your time at the College is an
                                opportunity to explore, grow, and take
                                bold steps in both academic and
                                extracurricular areas.
                                There is no single best path here—
                                students who are open to new
                                experiences and willing to step outside
                                their comfort zones gain the most from
                                their time with us.
                                At Newton Institute of Technology, we
                                encourage you to stretch your abilities
                                and make the most of every opportunity,
                                both in and out of the classroom.
                                We look forward to meeting you. If you
                                have any questions, concerns, or simply want to get acquainted, feel free to
                                reach out. You can email us at:
                                newtoninstituteoftechnology@gmail.com.All are welcome"
                            </div>
                        </div>

                        {/* Principal */}
                        <div className="text-center bg-[#F8F9FA] p-4 md:p-6 rounded-lg shadow-sm border border-[#E9ECEF] hover:shadow-md transition-shadow duration-300 w-full">
                            <div className="text-[#d4af37] mb-4 flex justify-center">
                                <FaUserTie className="text-4xl md:text-5xl border-4 border-[#d4af37] rounded-full p-2 md:p-3" />
                            </div>
                            <h3 className="text-lg md:text-xl font-semibold text-[#001f3f] break-words">ENG WILFRED MWENDIA</h3>
                            <p className="text-[#d4af37] mb-4 break-words">Principal</p>
                            <div className="text-[#64748b] text-sm max-h-48 overflow-y-auto break-words px-2">
                                "On behalf of the College Council,
                                Management Board, and Senate, I warmly
                                welcome you to Newton Institute of
                                Technology, the premier technical college of
                                higher learning in Kenya.
                                Your admission is a clear indication of your
                                drive and commitment to gaining practical
                                skills and successfully completing your
                                course.
                                At Newton Institute of Technology, we are
                                proud to have a highly qualified team of
                                lecturers dedicated to equipping you with
                                relevant knowledge and hands-on expertise.
                                Our mission is to produce holistic, dignified,
                                and well-rounded graduates across various
                                disciplines—graduates who not only meet
                                but exceed the expectations of the job
                                market.
                                Our students are nurtured to develop
                                strong communication skills, a solid ethical
                                foundation, a deep sense of responsibility, a
                                caring mindset, and a global outlook. They
                                are also instilled with a passion for
                                continuous learning and professional
                                excellence.
                                Newton Institute of Technology stands as a
                                benchmark for many institutions. We
                                continue to uphold a strong reputation both
                                corporately and in student life, as we stay
                                committed to our vision of being a premier
                                technical college recognized for academic
                                and professional excellence."
                            </div>
                        </div>

                        {/* Dean of Academics */}
                        <div className="text-center bg-[#F8F9FA] p-4 md:p-6 rounded-lg shadow-sm border border-[#E9ECEF] hover:shadow-md transition-shadow duration-300 w-full">
                            <div className="text-[#d4af37] mb-4 flex justify-center">
                                <FaUserTie className="text-4xl md:text-5xl border-4 border-[#d4af37] rounded-full p-2 md:p-3" />
                            </div>
                            <h3 className="text-lg md:text-xl font-semibold text-[#001f3f] break-words">ENG NICHOLAS NGORE</h3>
                            <p className="text-[#d4af37] mb-4 break-words">Dean of Academics</p>
                            <div className="text-[#64748b] text-sm max-h-48 overflow-y-auto break-words px-2">
                                "Academic excellence is at the heart of everything we do at Newton Institute.
                                We are committed to nurturing critical thinkers, innovators, and lifelong learners who will shape the future of technology and society.
                                Through a rigorous curriculum, dedicated faculty, and a supportive learning environment, we strive to empower every student to reach their full potential — both academically and professionally."
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials - Fixed responsiveness */}
            <section className="py-16 bg-gradient-to-b from-[#f1f5f9] to-[#e2e8f0] w-full">
                <div className="container mx-auto px-4 sm:px-6 w-full">
                    <h2 className="text-2xl md:text-3xl font-bold text-center text-[#001f3f] mb-4 break-words">Built By Our Students</h2>
                    <p className="text-center text-[#64748b] max-w-2xl mx-auto mb-8 md:mb-12 break-words px-4">
                        This system was entirely designed and developed by our talented Full Stack Software Developer students as their capstone project
                    </p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 max-w-6xl mx-auto mb-12 w-full px-4">
                        {/* Student 1 */}
                        <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-[#E9ECEF] transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-md w-full">
                            <div className="text-[#d4af37] mb-4">
                                <FaQuoteLeft className="text-xl md:text-2xl" />
                            </div>
                            <p className="text-[#64748b] mb-6 leading-relaxed break-words">
                                "As the lead developer, I architected the React frontend and implemented the Redux state management. Collaborating with my teammates on both frontend and backend was an incredible learning experience."
                            </p>
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-blue-100 mr-3 md:mr-4 overflow-hidden border-4 border-[#d4af37] flex-shrink-0">
                                    <img
                                        src={student1Image}
                                        alt="Saumu Mohamed"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h4 className="font-semibold text-[#001f3f] break-words">Saumu Mohamed</h4>
                                    <p className="text-sm text-[#64748b] mb-2 break-words">Full Stack Developer</p>
                                    <div className="flex flex-wrap gap-1">
                                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full break-words">Frontend</span>
                                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full break-words">Backend</span>
                                    </div>
                                </div>
                            </div>
                            <div className="pt-4 border-t border-[#E9ECEF]">
                                <p className="text-sm text-[#64748b] flex items-center break-words">
                                    <FaCode className="mr-2 text-[#d4af37] flex-shrink-0" />
                                    <span className="break-words">Developed: React components, Redux state, User authentication</span>
                                </p>
                            </div>
                        </div>

                        {/* Student 2 */}
                        <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-[#E9ECEF] transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-md w-full">
                            <div className="text-[#d4af37] mb-4">
                                <FaQuoteLeft className="text-xl md:text-2xl" />
                            </div>
                            <p className="text-[#64748b] mb-6 leading-relaxed break-words">
                                "I focused on building the Node.js/Express backend API and MongoDB integration. Working across the full stack helped me understand how all pieces connect in a real-world application."
                            </p>
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-green-100 mr-3 md:mr-4 overflow-hidden border-4 border-[#d4af37] flex-shrink-0">
                                    <img
                                        src={partner1Image}
                                        alt="Osiemo Michael"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h4 className="font-semibold text-[#001f3f] break-words">Osiemo Michael</h4>
                                    <p className="text-sm text-[#64748b] mb-2 break-words">Full Stack Developer</p>
                                    <div className="flex flex-wrap gap-1">
                                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full break-words">Frontend</span>
                                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full break-words">Backend</span>
                                    </div>
                                </div>
                            </div>
                            <div className="pt-4 border-t border-[#E9ECEF]">
                                <p className="text-sm text-[#64748b] flex items-center break-words">
                                    <FaServer className="mr-2 text-[#d4af37] flex-shrink-0" />
                                    <span className="break-words">Developed: REST API, Database design, Authentication middleware</span>
                                </p>
                            </div>
                        </div>

                        {/* Student 3 */}
                        <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-[#E9ECEF] transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-md w-full">
                            <div className="text-[#d4af37] mb-4">
                                <FaQuoteLeft className="text-xl md:text-2xl" />
                            </div>
                            <p className="text-[#64748b] mb-6 leading-relaxed break-words">
                                "I worked on both the React frontend and backend API integration. Collaborating on the full MERN stack taught me how to build scalable applications with modern technologies."
                            </p>
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-purple-100 mr-3 md:mr-4 overflow-hidden border-4 border-[#d4af37] flex-shrink-0">
                                    <img
                                        src={alumni1Image}
                                        alt="Douglas Juma"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h4 className="font-semibold text-[#001f3f] break-words">Douglas Juma</h4>
                                    <p className="text-sm text-[#64748b] mb-2 break-words">Full Stack Developer</p>
                                    <div className="flex flex-wrap gap-1">
                                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full break-words">Frontend</span>
                                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full break-words">Backend</span>
                                    </div>
                                </div>
                            </div>
                            <div className="pt-4 border-t border-[#E9ECEF]">
                                <p className="text-sm text-[#64748b] flex items-center break-words">
                                    <FaDatabase className="mr-2 text-[#d4af37] flex-shrink-0" />
                                    <span className="break-words">Developed: API integration, UI components, Database optimization</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact & Map - Fixed responsiveness */}
            <section className="py-16 bg-white w-full">
                <div className="container mx-auto px-4 sm:px-6 w-full">
                    <h2 className="text-2xl md:text-3xl font-bold text-center text-[#001f3f] mb-8 md:mb-12 break-words">Visit Us</h2>

                    <div className="flex flex-col lg:flex-row rounded-lg overflow-hidden shadow-lg max-w-full">
                        {/* Contact Info */}
                        <div className="lg:w-1/3 bg-[#001f3f] text-white p-6 md:p-8 rounded-t-lg lg:rounded-l-lg lg:rounded-tr-none w-full">
                            <h3 className="text-xl md:text-2xl font-semibold mb-6 break-words">
                                <FaMapMarkerAlt className="inline mr-3 text-[#d4af37]" />
                                Contact Information
                            </h3>

                            <div className="mb-6">
                                <h4 className="font-semibold mb-2 break-words">Address</h4>
                                <p className="break-words">Newton Institute of Technology</p>
                                <p className="break-words">Migori, Kenya</p>
                            </div>

                            <div className="mb-6">
                                <h4 className="font-semibold mb-2 break-words">Contact</h4>
                                <p className="flex items-center mb-2 break-words">
                                    <FaPhone className="mr-3 text-[#d4af37] flex-shrink-0" /> +254 713 584 858
                                </p>
                                <p className="flex items-center mb-2 break-words">
                                    <FaEnvelope className="mr-3 text-[#d4af37] flex-shrink-0" /> newtonInstituteoftechnology@gmail.com
                                </p>
                                <p className="flex items-center break-words">
                                    <FaGlobe className="mr-3 text-[#d4af37] flex-shrink-0" /> nitkenya.com
                                </p>
                            </div>

                            <div>
                                <h4 className="font-semibold mb-2 break-words">Office Hours</h4>
                                <p className="break-words">Monday - Friday: 8:00 AM - 5:00 PM</p>
                                <p className="break-words">Saturday & Sunday: Closed</p>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="lg:w-2/3 h-64 md:h-80 lg:h-auto w-full">
                            <MapSection />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;