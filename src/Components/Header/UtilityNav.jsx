import {
  FaBook,
  FaCalendarAlt,
  FaUsers,
  FaQuestionCircle,
  FaNewspaper,
  FaMoneyBillWave,
  FaGraduationCap,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export const UtilityNav = ({ isOpen, onToggle }) => {
  const utilityItems = [
    { text: "Club & Societies", icon: FaBook, link: "/clubs-and-societies" },
    { text: "Campus Facilities", icon: FaCalendarAlt, link: "/campus-facilities" },
    { text: "Testimonials", icon: FaGraduationCap, link: "/testimonial-section" },
    { text: "Student Life", icon: FaUsers, link: "/student-life" },
    { text: "FAQs", icon: FaQuestionCircle, link: "/faqs" },
    { text: "Blog", icon: FaNewspaper, link: "/blog" },
    { text: "News & Events", icon: FaNewspaper, link: "/news-and-events" },
    { text: "Student Organisations", icon: FaUsers, link: "/student-organizations-page" },
    { text: "Alumni", icon: FaGraduationCap, link: "/alumni-page" },
    { text: "Pay Fee", icon: FaMoneyBillWave, link: "/payment-form" },
  ];

  return (
    <div className="bg-[#001f3f] shadow-sm border-t border-[#e5e7eb]">
      {/* Desktop View */}
      <div className="hidden md:block">
        <div className="container mx-auto px-4 py-1.5">
          <ul className="flex flex-wrap justify-center gap-6 text-xs font-medium text-white">
            {utilityItems.map((item, i) => (
              <li key={i}>
                <Link
                  to={item.link}
                  className="flex items-center gap-1 px-1 py-0.5 text-xs text-white hover:bg-[#d4af37]/20 rounded transition-all duration-200"
                >
                  <item.icon className="text-[#d4af37] text-sm" />
                  <span>{item.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile View */}
      <div className="md:hidden">
        <div className="container mx-auto px-2">
          <button
            onClick={() => onToggle(!isOpen)}
            className="w-full flex items-center justify-between px-3 py-2 text-white font-medium text-xs focus:outline-none focus:ring-1 focus:ring-[#d4af37]"
            aria-expanded={isOpen}
          >
            <div className="flex items-center gap-1">
              <FaQuestionCircle className="text-[#d4af37] text-sm" />
              <span>Quick Links</span>
            </div>
            {isOpen ? (
              <FaChevronUp className="text-sm" />
            ) : (
              <FaChevronDown className="text-sm" />
            )}
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.ul
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="pb-2"
              >
                {utilityItems.map((item, i) => (
                  <li key={i}>
                    <Link
                      to={item.link}
                      onClick={() => onToggle(false)}
                      className="flex items-center gap-2 px-3 py-1.5 text-xs text-white hover:bg-[#d4af37]/20 transition-colors duration-200"
                    >
                      <item.icon className="text-[#d4af37] text-sm" />
                      <span>{item.text}</span>
                    </Link>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};