import {
  FaHome,
  FaUsers,
  FaBook,
  FaUserGraduate,
  FaEnvelope,
  FaChevronDown,
  FaChevronRight,
  FaLaptopCode,
  FaSpa,
  FaMusic,
  FaTractor,
  FaCarAlt,
} from "react-icons/fa";
import { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const DropdownMenu = ({ items, isOpen, onItemClick }) => {
  return (
    <ul className={`
      md:absolute left-0 mt-1 w-full md:w-56 bg-white rounded-md shadow-lg py-1 z-10 border border-gray-200
      transition-all duration-200 ease-out origin-top
      ${isOpen ? 
        'opacity-100 scale-y-100 translate-y-0 pointer-events-auto max-h-[500px]' : 
        'opacity-0 scale-y-95 -translate-y-1 pointer-events-none max-h-0 overflow-hidden'
      }
    `}>
      {items.map((item, index) => (
        <li key={index}>
          <NavLink
            to={item.href}
            onClick={onItemClick}
            className={({ isActive }) => 
              `flex items-center justify-between gap-2 px-3 py-2.5 text-sm text-gray-800 hover:bg-blue-50 hover:text-yellow-500 transition-colors duration-150 ${
                isActive ? 'bg-blue-50 text-yellow-500' : ''
              }`
            }
            end
          >
            <div className="flex items-center gap-2">
              <item.icon className="text-navy-blue-600 min-w-[16px] text-sm" /> 
              <span>{item.text}</span>
            </div>
            <FaChevronRight className="md:hidden text-xs" />
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export const MainNav = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [hoverTimeout, setHoverTimeout] = useState(null);
  const navRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (hoverTimeout) clearTimeout(hoverTimeout);
    };
  }, [hoverTimeout]);

  const toggleDropdown = (menu) => {
    if (menu === 'courses' && openDropdown !== 'courses') {
      // If clicking to open courses dropdown, navigate to first course
      navigate('/courses/ict');
    }
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  const handleMouseEnter = (menu) => {
    if (hoverTimeout) clearTimeout(hoverTimeout);
    const timeout = setTimeout(() => {
      setOpenDropdown(menu);
    }, 150);
    setHoverTimeout(timeout);
  };

  const handleMouseLeave = () => {
    if (hoverTimeout) clearTimeout(hoverTimeout);
    const timeout = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
    setHoverTimeout(timeout);
  };

  const handleItemClick = () => {
    // Close mobile menu when any item is clicked
    if (window.innerWidth < 768) {
      setMobileMenuOpen(false);
    }
    setOpenDropdown(null);
  };

  const coursesItems = [
    { text: "ICT Programs", icon: FaLaptopCode, href: "/courses/ict" },
    { text: "Beauty & Wellness", icon: FaSpa, href: "/courses/beauty" },
    { text: "Music", icon: FaMusic, href: "/courses/creativeArts" },
    { text: "Plant Operator", icon: FaTractor, href: "/courses/technical" },
    { text: "Driving School", icon: FaCarAlt, href: "/courses/driving" },
  ];

  return (
    <nav 
      ref={navRef}
      className={`
        ${mobileMenuOpen ? 'block' : 'hidden'} 
        md:block absolute md:static top-full left-0 w-full md:w-auto 
        bg-white md:bg-transparent shadow-lg md:shadow-none
        border-t border-navy-blue-700 md:border-t-0
      `}
    >
      <ul className="flex flex-col md:flex-row space-y-0 md:space-y-0 md:space-x-4 py-1 md:py-0 px-3 md:px-0">
        <li>
          <NavLink
            to="/"
            onClick={handleItemClick}
            className={({ isActive }) =>
              `flex items-center gap-1.5 py-2.5 px-2 text-sm transition-colors duration-150 ${
                isActive ? "text-yellow-500" : "text-navy-blue-800 hover:text-yellow-500"
              }`
            }
            end
          >
            <FaHome className="text-sm" /> <span>Home</span>
            <FaChevronRight className="md:hidden ml-auto text-xs" />
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/about"
            onClick={handleItemClick}
            className={({ isActive }) =>
              `flex items-center gap-1.5 py-2.5 px-2 text-sm transition-colors duration-150 ${
                isActive ? "text-yellow-500" : "text-navy-blue-800 hover:text-yellow-500"
              }`
            }
          >
            <FaUsers className="text-sm" /> <span>About</span>
            <FaChevronRight className="md:hidden ml-auto text-xs" />
          </NavLink>
        </li>

        {/* Courses Dropdown */}
        <li 
          className="relative"
          onMouseEnter={() => !mobileMenuOpen && handleMouseEnter('courses')}
          onMouseLeave={handleMouseLeave}
        >
          <button
            onClick={() => toggleDropdown('courses')}
            className="flex items-center justify-between gap-1.5 text-sm text-navy-blue-800 hover:text-yellow-500 transition-colors duration-150 py-2.5 px-2 w-full md:w-auto"
          >
            <div className="flex items-center gap-1.5">
              <FaBook className="text-sm" /> <span>Courses</span>
            </div>
            <FaChevronDown className={`
              text-xs transition-transform duration-200 ml-0.5
              ${openDropdown === 'courses' ? 'rotate-180' : ''}
            `} />
          </button>
          <DropdownMenu
            items={coursesItems}
            isOpen={openDropdown === 'courses'}
            onItemClick={handleItemClick}
          />
        </li>

        <li>
          <NavLink
            to="/admissions"
            onClick={handleItemClick}
            className={({ isActive }) =>
              `flex items-center gap-1.5 py-2.5 px-2 text-sm transition-colors duration-150 ${
                isActive ? "text-yellow-500" : "text-navy-blue-800 hover:text-yellow-500"
              }`
            }
          >
            <FaUserGraduate className="text-sm" /> <span>Admissions</span>
            <FaChevronRight className="md:hidden ml-auto text-xs" />
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/contact"
            onClick={handleItemClick}
            className={({ isActive }) =>
              `flex items-center gap-1.5 py-2.5 px-2 text-sm transition-colors duration-150 ${
                isActive ? "text-yellow-500" : "text-navy-blue-800 hover:text-yellow-500"
              }`
            }
          >
            <FaEnvelope className="text-sm" /> <span>Contact</span>
            <FaChevronRight className="md:hidden ml-auto text-xs" />
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};