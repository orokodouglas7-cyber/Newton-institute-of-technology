import { FaChevronDown } from 'react-icons/fa';

export const NavItem = ({ icon: Icon, text, hasDropdown = false, children, className = '' }) => {
  return (
    <li className={`relative group ${className}`}>
      <a 
        href={`/${text.toLowerCase()}`} 
        className={`
          flex items-center gap-0.3 px-4 py-2 rounded-md transition-all
          font-medium text-current group-hover:bg-opacity-10
        `}
      >
        {Icon && <Icon className="text-current" />} 
        {text} 
        {hasDropdown && <FaChevronDown className="text-xs ml-1 transition-transform group-hover:rotate-180" />}
      </a>
      {children}
    </li>
  );
};