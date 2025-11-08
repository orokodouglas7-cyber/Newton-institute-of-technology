import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const WhatsAppIcon = ({ isHovered }) => (
  <svg 
    width="24" 
    height="24" 
    viewBox="0 0 24 24"
    className={`transition-all duration-300 ${isHovered ? 'scale-110 rotate-12' : 'scale-100 rotate-0'}`}
    aria-hidden="true"
  >
    <path 
      fill="currentColor" 
      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
    />
  </svg>
);

const FloatingWhatsAppButton = ({ 
  phoneNumber = '+254713584858',
  message = "Hello, I'm interested in your programs and would like to speak with an advisor.",
  position = 'right',
  bottom = '20',
  margin = '8',
  showOnMobile = true,
  autoHideTimeout = 30,
  pulseEffect = true,
  showText = false,
  text = "WhatsApp Us",
  size = '14',
  color = 'bg-[#25D366]',
  hoverColor = 'bg-[#128C7E]',
  zIndex = 'z-[9999]',
  analytics = true,
  pulseColor = 'bg-[#25D366]',
  className = '',
  buttonClassName = ''
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [timeLeft, setTimeLeft] = useState(autoHideTimeout);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    
    let timeoutId;
    let intervalId;
    
    if (autoHideTimeout > 0) {
      intervalId = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(intervalId);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      timeoutId = setTimeout(() => {
        setIsVisible(false);
      }, autoHideTimeout * 1000);
    }
    
    return () => {
      window.removeEventListener('resize', checkIfMobile);
      if (timeoutId) clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [autoHideTimeout]);

  const contactAdvisor = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    
    if (analytics) {
      if (window.gtag) {
        window.gtag('event', 'whatsapp_click', {
          'event_category': 'engagement',
          'event_label': 'floating_whatsapp_button'
        });
      }
      
      if (window.fbq) {
        window.fbq('track', 'Contact');
      }
      
      if (window.lintrk) {
        window.lintrk('track', { conversion_id: 'WhatsAppClick' });
      }
    }
  };

  if (!showOnMobile && isMobile) return null;
  if (!isVisible) return null;

  return (
    <div 
      className={`
        fixed ${zIndex}
        ${position === 'right' ? `right-${margin}` : `left-${margin}`}
        bottom-${bottom}
        flex flex-col items-center gap-2
        ${pulseEffect ? 'hover:animate-none' : ''}
        ${className}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {showText && (
        <div className={`
          bg-black/70 text-white px-3 py-1 rounded-full
          text-sm font-medium whitespace-nowrap
          transition-opacity duration-300 pointer-events-none
          ${isHovered ? 'opacity-100' : 'opacity-0'}
          backdrop-blur-sm
        `}>
          {text}
        </div>
      )}
      <div className="relative">
        {autoHideTimeout > 0 && timeLeft > 0 && (
          <div className="
            absolute -top-2 -right-2
            bg-black/70 text-white rounded-full
            w-6 h-6 flex items-center justify-center
            text-xs font-bold
          ">
            {timeLeft}
          </div>
        )}
        {pulseEffect && (
          <div className={`
            absolute inset-0 rounded-full ${pulseColor} opacity-50 -z-10
            animate-ping
          `} />
        )}
        <button
          className={`
            ${color} ${isHovered ? hoverColor : color}
            w-${size} h-${size} rounded-full
            flex items-center justify-center
            cursor-pointer shadow-lg
            transition-all duration-300
            ${isHovered ? 'scale-110 -translate-y-1' : 'scale-100'}
            active:scale-95 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50
            ${buttonClassName}
          `}
          onClick={contactAdvisor}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
          aria-label="Contact via WhatsApp"
        >
          <WhatsAppIcon isHovered={isHovered} />
        </button>
      </div>
    </div>
  );
};

FloatingWhatsAppButton.propTypes = {
  phoneNumber: PropTypes.string,
  message: PropTypes.string,
  position: PropTypes.oneOf(['left', 'right']),
  bottom: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  margin: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  showOnMobile: PropTypes.bool,
  autoHideTimeout: PropTypes.number,
  pulseEffect: PropTypes.bool,
  showText: PropTypes.bool,
  text: PropTypes.string,
  size: PropTypes.string,
  color: PropTypes.string,
  hoverColor: PropTypes.string,
  zIndex: PropTypes.string,
  analytics: PropTypes.bool,
  pulseColor: PropTypes.string,
  className: PropTypes.string,
  buttonClassName: PropTypes.string
};

export default FloatingWhatsAppButton;