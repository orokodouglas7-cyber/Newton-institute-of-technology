import { Link } from 'react-router-dom';

const FooterBottom = () => {
  return (
    <div className="footer-bottom border-t border-blue-700 pt-6 flex flex-col md:flex-row justify-between items-center">
      <p className="mb-4 md:mb-0">
        &copy;<span lang="en"> 2023 @ Newton Institute Of Technology. All rights reserved.</span>
      </p>
      <div className="footer-legal flex flex-wrap justify-center gap-x-4 gap-y-2">
        <Link 
          to="/privacy-policy" 
          className="hover:text-yellow-400 transition-colors text-sm md:text-base"
        >
          Privacy Policy
        </Link>
        <Link 
          to="/terms-of-use" 
          className="hover:text-yellow-400 transition-colors text-sm md:text-base"
        >
          Terms of Service
        </Link>
        <Link 
          to="/cookies-policy" 
          className="hover:text-yellow-400 transition-colors text-sm md:text-base"
        >
          Cookies Policy
        </Link>
      </div>
    </div>
  );
};

export default FooterBottom;