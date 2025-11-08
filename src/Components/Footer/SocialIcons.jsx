import { FaFacebookF, FaLinkedinIn, FaInstagram, FaYoutube } from 'react-icons/fa';

const SocialIcons = () => {
  return (
    <div className="flex space-x-3">
      <a 
        href="https://web.facebook.com/nitkenya" 
        aria-label="Facebook"
        className="bg-blue-700 hover:bg-blue-600 p-2 rounded-full transition-colors"
      >
        <FaFacebookF className="text-lg" />
      </a>
      <a 
        href="https://www.linkedin.com/company/newton-institute-of-technology/?originalSubdomain=ke" 
        aria-label="LinkedIn"
        className="bg-blue-700 hover:bg-blue-600 p-2 rounded-full transition-colors"
      >
        <FaLinkedinIn className="text-lg" />
      </a>
      <a 
        href="https://www.instagram.com/institute.newton?igsh=cGRzMXFjNXEyeTNv" 
        aria-label="Instagram"
        className="bg-blue-700 hover:bg-blue-600 p-2 rounded-full transition-colors"
      >
        <FaInstagram className="text-lg" />
      </a>
      <a 
        href="https://www.youtube.com/@Newtoninstituteoftechnology" 
        aria-label="YouTube"
        className="bg-blue-700 hover:bg-blue-600 p-2 rounded-full transition-colors"
      >
        <FaYoutube className="text-lg" />
      </a>
    </div>
  );
};

export default SocialIcons;