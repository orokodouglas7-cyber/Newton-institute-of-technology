import { FaFacebookF, FaLinkedin, FaInstagram, FaYoutube } from 'react-icons/fa';

const SocialLinks = () => {
  return (
    <div className="social-links mb-8">
      <h4 className="text-xl font-semibold text-[#001f3f] mb-4">Connect With Us</h4>
      <div className="footer-social flex space-x-4">
        <a 
          href="https://web.facebook.com/nitkenya" 
          aria-label="Facebook"
          className="bg-[#001f3f] text-white p-3 rounded-full hover:bg-[#162C4F] transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaFacebookF />
        </a>
        <a 
          href="https://www.linkedin.com/company/newton-institute-of-technology/?originalSubdomain=ke" 
          aria-label="LinkedIn"
          className="bg-[#001f3f] text-white p-3 rounded-full hover:bg-[#162C4F] transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>
        <a 
          href="https://www.instagram.com/institute.newton?igsh=cGRzMXFjNXEyeTNv" 
          aria-label="Instagram"
          className="bg-[#001f3f] text-white p-3 rounded-full hover:bg-[#162C4F] transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram />
        </a>
        <a 
          href="https://www.youtube.com/@Newtoninstituteoftechnology" 
          aria-label="YouTube"
          className="bg-[#001f3f] text-white p-3 rounded-full hover:bg-[#162C4F] transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaYoutube />
        </a>
      </div>
    </div>
  );
};

export default SocialLinks;