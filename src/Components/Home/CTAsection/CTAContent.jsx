import { Link } from 'react-router-dom';
import CTAButton from '../../Buttons/CTAButton.jsx';
import PropTypes from 'prop-types';

const CTAContent = ({ 
  title, 
  description, 
  primaryButtonText = "Apply Now", 
  primaryButtonLink = "/admissions",
  secondaryButtonText = "Explore Programs",
  secondaryButtonLink = "/courses/ict"
}) => {
  return (
    <div className="relative z-10 container mx-auto text-center px-4">
      <h2 className="text-2xl md:text-3xl font-bold mb-5 text-white">{title}</h2>
      <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-gray-200">
        {description}
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <CTAButton 
          to={primaryButtonLink}
          variant="primary"
        >
          {primaryButtonText}
        </CTAButton>
        <CTAButton 
          to={secondaryButtonLink}
          variant="secondary"
        >
          {secondaryButtonText}
        </CTAButton>
      </div>
    </div>
  );
};

CTAContent.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  primaryButtonText: PropTypes.string,
  primaryButtonLink: PropTypes.string,
  secondaryButtonText: PropTypes.string,
  secondaryButtonLink: PropTypes.string
};

export default CTAContent;