import { FaHome, FaInfoCircle, FaBook, FaUserGraduate, FaEnvelope } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const FooterLinks = () => {
  return (
    <div className="footer-links">
      <h4 className="text-xl font-semibold mb-4 text-yellow-400">Quick Links</h4>
      <ul className="space-y-2">
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `flex items-center gap-2 transition-colors ${
                isActive ? 'text-yellow-400' : 'hover:text-yellow-400'
              }`
            }
            end
          >
            <FaHome /> Home
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              `flex items-center gap-2 transition-colors ${
                isActive ? 'text-yellow-400' : 'hover:text-yellow-400'
              }`
            }
          >
            <FaInfoCircle /> About Us
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/courses/ict" 
            className={({ isActive }) => 
              `flex items-center gap-2 transition-colors ${
                isActive ? 'text-yellow-400' : 'hover:text-yellow-400'
              }`
            }
          >
            <FaBook /> Courses
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/admissions" 
            className={({ isActive }) => 
              `flex items-center gap-2 transition-colors ${
                isActive ? 'text-yellow-400' : 'hover:text-yellow-400'
              }`
            }
          >
            <FaUserGraduate /> Admissions
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => 
              `flex items-center gap-2 transition-colors ${
                isActive ? 'text-yellow-400' : 'hover:text-yellow-400'
              }`
            }
          >
            <FaEnvelope /> Contact
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default FooterLinks;