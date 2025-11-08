import { FaBars } from 'react-icons/fa';
import logoImage from '../../assets/logo.jpeg'; 

export const Logo = ({ onMenuToggle }) => {
  return (
    <div className="flex items-center justify-between w-full">
      {/* Logo and Text Content - always visible */}
      <div className="flex items-center gap-2 md:gap-4">
        <div className="relative">
          <img 
            src={logoImage} 
            width="70" 
            height="70" 
            alt="Newton Institute Of Technology" 
            loading="lazy"
            className="rounded-full object-cover w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 border-2 border-gold shadow-md"
          />
        </div>
        
        {/* Text Content - visible on all screens but with different sizing */}
        <div className="block">
          <h1 className="text-sm sm:text-base md:text-xl font-bold text-navy-blue tracking-tight">
            Newton Institute of Technology
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-0.5 sm:mt-1 font-medium">
            Building Your Dream Career
          </p>
        </div>
      </div>
      
      {/* Mobile Menu Button - visible on mobile only */}
      <button 
        className="md:hidden p-1 sm:p-2 text-navy-blue hover:text-gold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-opacity-50 rounded-full"
        onClick={onMenuToggle}
        aria-label="Toggle navigation"
      >
        <FaBars className="text-xl sm:text-2xl" />
      </button>
    </div>
  );
};