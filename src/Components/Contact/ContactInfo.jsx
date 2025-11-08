import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaInfoCircle } from 'react-icons/fa';
import SocialLinks from './SocialLinks';

const ContactInfo = () => {
  return (
    <div className="contact-info bg-white p-8 rounded-lg shadow-sm border border-[#E9ECEF] lg:w-1/2">
      <h3 className="text-2xl font-bold text-[#001f3f] mb-6">Contact Information</h3>
      
      <div className="contact-details space-y-4 mb-8">
        <p className="flex items-start">
          <FaPhone className="mt-1 mr-3 text-[#001f3f]" />
          <span>
            <strong className="text-[#001f3f]">Phone:</strong> 
            <span className="text-[#64748b] ml-2">+254 713 584 858</span>
          </span>
        </p>
        <p className="flex items-start">
          <FaEnvelope className="mt-1 mr-3 text-[#001f3f]" />
          <span>
            <strong className="text-[#001f3f]">Email:</strong> 
            <a href="mailto:newtoninstituteoftechnology@gmail.com" className="text-[#001f3f] ml-2 hover:underline hover:text-[#162C4F]">
              newtoninstituteoftechnology@gmail.com
            </a>
          </span>
        </p>
        <p className="flex items-start">
          <FaMapMarkerAlt className="mt-1 mr-3 text-[#001f3f]" />
          <span>
            <strong className="text-[#001f3f]">Address:</strong> 
            <span className="text-[#64748b] ml-2">Newton Institute of Technology, Migori, Kenya</span>
          </span>
        </p>
        <p className="flex items-start">
          <FaClock className="mt-1 mr-3 text-[#001f3f]" />
          <span>
            <strong className="text-[#001f3f]">Hours:</strong> 
            <span className="text-[#64748b] ml-2">
              Monday - Friday: 8:00 AM - 5:00 PM | Saturday: 9:00 AM - 1:00 PM
            </span>
          </span>
        </p>
      </div>
      
      <SocialLinks />
      
      <div className="lecturers-info">
        <h4 className="text-xl font-semibold text-[#001f3f] mb-4">Our Academic Team</h4>
        <p className="text-[#64748b] mb-4">
          Our institution boasts a team of highly qualified and experienced lecturers who are dedicated to providing quality education and mentorship to our students. They are available for consultation during office hours.
        </p>
        <p className="flex items-start text-[#64748b]">
          <FaInfoCircle className="mt-1 mr-3 text-[#001f3f]" />
          <span>
            <strong className="text-[#001f3f]">Lecturer Consultation Hours:</strong> 
            <span className="ml-2">Monday - Thursday: 10:00 AM - 3:00 PM</span>
          </span>
        </p>
      </div>
    </div>
  );
};

export default ContactInfo;