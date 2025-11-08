import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

const CTAButton = ({ to, href, variant = 'primary', children, ...props }) => {
  // Base button classes
  const baseClasses = 'font-bold py-3 px-6 rounded-lg transition-all duration-300 text-center';
  
  // Variant classes
  const variantClasses = {
    primary: 'bg-yellow-500 hover:bg-yellow-600 text-white hover:scale-105',
    secondary: 'border-2 border-white hover:bg-white hover:text-blue-800 text-white hover:scale-105'
  };

  const className = `${baseClasses} ${variantClasses[variant]}`;

  // Use Link for internal routes, regular a tag for external
  return to ? (
    <Link to={to} className={className} {...props}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className} {...props}>
      {children}
    </a>
  );
};

CTAButton.propTypes = {
  to: PropTypes.string,
  href: PropTypes.string,
  variant: PropTypes.oneOf(['primary', 'secondary']),
  children: PropTypes.node.isRequired
};

export default CTAButton;