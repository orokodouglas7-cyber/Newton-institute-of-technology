import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGraduationCap, faInfoCircle, faDownload } from '@fortawesome/free-solid-svg-icons';
import PropTypes from 'prop-types';

const GetStartedSection = ({ openApplicationModal, showNotification }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  
  const PDF_FILES = {
    BROCHURE: '/assets/files/NIT bronchure.pdf',
  };

  const handleDownloadBrochure = async () => {
    if (isDownloading) return;
    
    setIsDownloading(true);
    showNotification('Preparing brochure download...', 'info');
    
    try {
      // Add artificial delay to show loading state (remove if not needed)
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const response = await fetch(PDF_FILES.BROCHURE);
      if (!response.ok) throw new Error('File not found');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'NIT-Brochure.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      
      showNotification('Brochure downloaded successfully!', 'success');
    } catch (err) {
      showNotification('Failed to download brochure.', 'error');
      console.error(err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="mt-12 px-4 sm:px-6 lg:px-0">
      <article className="bg-yellow-50 p-6 md:p-8 rounded-xl border border-yellow-200 shadow-sm hover:shadow-md transition-shadow duration-300">
        <h3 className="text-[#001f3f] pb-4 mb-6 border-b-2 border-yellow-300 flex items-center gap-3 text-xl md:text-2xl font-bold">
          <FontAwesomeIcon 
            icon={faGraduationCap} 
            className="text-yellow-500 text-2xl" 
          />
          Your Future Starts Here
        </h3>

        <div className="mb-8">
          <p className="text-gray-700 leading-relaxed text-base md:text-lg">
            Join our community of learners and gain the skills you need for a successful career in beauty and wellness. 
            Our advisors are ready to help you choose the perfect program.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button
            className="flex items-center justify-center gap-3 bg-yellow-500 text-gray-900 py-4 px-8 rounded-full font-semibold transition-all duration-300 hover:bg-yellow-600 hover:shadow-lg hover:scale-105 active:scale-95 min-w-[160px] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            onClick={openApplicationModal}
            aria-label="Apply now for our programs"
          >
            <FontAwesomeIcon icon={faInfoCircle} className="text-lg" />
            <span>Apply Now</span>
          </button>
          
          <button
            className="flex items-center justify-center gap-3 bg-[#001f3f] text-white py-4 px-8 rounded-full font-semibold transition-all duration-300 hover:bg-gray-800 hover:shadow-lg hover:scale-105 active:scale-95 min-w-[160px] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            onClick={handleDownloadBrochure}
            disabled={isDownloading}
            aria-label="Download program brochure"
          >
            <FontAwesomeIcon 
              icon={isDownloading ? "spinner" : faDownload} 
              className={`text-lg ${isDownloading ? "animate-spin" : ""}`}
            />
            <span>
              {isDownloading ? 'Downloading...' : 'Download Brochure'}
            </span>
          </button>
        </div>
        
        {/* Quick stats or additional info */}
        <div className="mt-8 pt-6 border-t border-yellow-200 grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-[#001f3f]">98%</div>
            <div className="text-sm text-gray-600">Success Rate</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#001f3f]">24/7</div>
            <div className="text-sm text-gray-600">Support</div>
          </div>
        </div>
      </article>
    </div>
  );
};

GetStartedSection.propTypes = {
  openApplicationModal: PropTypes.func.isRequired,
  showNotification: PropTypes.func.isRequired
};

export default GetStartedSection;