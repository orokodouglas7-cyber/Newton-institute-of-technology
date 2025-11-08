import React, { useState, useEffect, useCallback } from 'react';

// Debounce utility
const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

const BackToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  const checkScroll = useCallback(() => {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    setIsVisible(scrollPosition > 200); // Lower threshold for mobile
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const debouncedCheckScroll = debounce(checkScroll, 100);
    checkScroll(); // Initial check
    window.addEventListener('scroll', debouncedCheckScroll);
    return () => window.removeEventListener('scroll', debouncedCheckScroll);
  }, [checkScroll]);

  return (
    <button
      className={`
        fixed z-50
        bottom-4 left-1/2 transform -translate-x-1/2
        w-14 h-14 p-3
        bg-[#001f3f] hover:bg-blue-600  // Your blue colors
        text-white
        rounded-full
        shadow-lg
        transition-all duration-300
        border-2 border-yellow-400     // Your yellow border
        focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-75
        ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
        md:bottom-6 md:left-auto md:right-6 md:transform-none  // Desktop position
      `}
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6 mx-auto"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"
          clipRule="evenodd"
        />
      </svg>
    </button>
  );
};

export default BackToTopButton;