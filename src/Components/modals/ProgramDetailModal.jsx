import React, { useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { programDetails } from '../../programs';

const ProgramDetailModal = ({ programId, onClose, onApply }) => {
  const program = programDetails[programId];
  const modalRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Focus the modal when it opens
  useEffect(() => {
    if (modalRef.current && program) modalRef.current.focus();
  }, [programId, program]);

  // Loading state
  if (!program) return (
    <div className="fixed inset-0 bg-[#001f3f]/70 flex items-center justify-center z-[2000]">
      <div className="bg-white p-8 rounded-xl text-center">
        <i className="fas fa-spinner fa-spin text-3xl text-[#FFD700] mb-4"></i>
        <p className="text-[#001f3f]">Loading program details...</p>
      </div>
    </div>
  );

  return (
    <div 
      className="fixed inset-0 bg-[#001f3f]/70 flex items-center justify-center z-[2000] transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      ref={modalRef}
      tabIndex={-1}
    >
      <div className="bg-white rounded-xl w-[90%] max-w-[800px] max-h-[90vh] overflow-y-auto shadow-xl relative transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)]">
        <div className="bg-[#001f3f] text-white p-6 rounded-t-xl sticky top-0 z-10 flex justify-between items-center">
          <h2 id="program-modal-title" className="text-white m-0 text-[1.2rem] font-bold">
            {program.title}
          </h2>
          <button
            className="bg-none border-none text-white text-[1.2rem] cursor-pointer transition-all duration-300 w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/20 hover:rotate-90"
            onClick={onClose}
            aria-label="Close modal"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>
        
        <div className="p-8">
          <div className="program-header flex items-start gap-6 mb-8">
            <div className="text-[3.5rem] text-[#FFD700]">
              <i className={program.icon}></i>
            </div>
            <div className="program-header-content">
              <h3 className="text-[1.2rem] font-bold text-[#0A192F] mb-2">{program.title}</h3>
              <p className="text-[#64748b] text-base">{program.description}</p>
            </div>
          </div>
          
          <div className="program-details-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="program-detail-card bg-white p-6 rounded-lg shadow-sm border border-[#E9ECEF]">
              <h4 className="text-[#FFD700] mb-6 relative pb-2 text-base font-bold">
                Program Highlights
                <span className="absolute bottom-0 left-0 w-[50px] h-[2px] bg-[#FFE55C]"></span>
              </h4>
              <ul className="list-none">
                {program.highlights.map((highlight, index) => (
                  <li key={index} className="mb-2 relative pl-6 leading-relaxed before:content-['•'] before:absolute before:left-0 before:text-[#FFD700] before:font-bold before:text-[1.2rem]">
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="program-detail-card bg-white p-6 rounded-lg shadow-sm border border-[#E9ECEF]">
              <h4 className="text-[#FFD700] mb-6 relative pb-2 text-base font-bold">
                Duration & Certification
                <span className="absolute bottom-0 left-0 w-[50px] h-[2px] bg-[#FFE55C]"></span>
              </h4>
              <p className="text-[#64748b] text-base mb-2"><strong>Duration:</strong> {program.duration}</p>
              <p className="text-[#64748b] text-base"><strong>Certification:</strong> {program.certification}</p>
              {program.prerequisites && (
                <p className="text-[#64748b] text-base mt-2"><strong>Prerequisites:</strong> {program.prerequisites}</p>
              )}
            </div>
            
            <div className="program-detail-card bg-white p-6 rounded-lg shadow-sm border border-[#E9ECEF]">
              <h4 className="text-[#FFD700] mb-6 relative pb-2 text-base font-bold">
                Career Paths
                <span className="absolute bottom-0 left-0 w-[50px] h-[2px] bg-[#FFE55C]"></span>
              </h4>
              <ul className="list-none">
                {program.careerPaths.map((path, index) => (
                  <li key={index} className="mb-2 relative pl-6 leading-relaxed before:content-['•'] before:absolute before:left-0 before:text-[#FFD700] before:font-bold before:text-[1.2rem]">
                    {path}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="program-curriculum mb-8">
            <h4 className="text-[1.2rem] font-bold text-[#0A192F] mb-6 relative pb-2">
              Curriculum Overview
              <span className="absolute bottom-0 left-0 w-[80px] h-[3px] bg-[#FFD700] rounded-full"></span>
            </h4>
            <ul className="curriculum-list grid grid-cols-1 md:grid-cols-2 gap-4 list-none">
              {program.curriculum.map((item, index) => (
                <li key={index} className="p-4 bg-[#F8F9FA] rounded-md border-l-3 border-[#FFE55C]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="program-cta flex gap-6 mt-8 justify-center flex-wrap">
            <button 
              className="bg-[#FFD700] text-[#001f3f] py-3 px-6 border-none rounded-lg font-semibold cursor-pointer transition-all duration-300 hover:bg-[#FFE55C] hover:translate-y-[-2px] hover:shadow-sm"
              onClick={onApply}
            >
              Apply Now
            </button>
            <button 
              className="bg-[#E9ECEF] text-[#0A192F] py-3 px-6 border-none rounded-lg font-semibold cursor-pointer transition-all duration-300 hover:bg-[#d1d5db] hover:translate-y-[-2px] hover:shadow-sm"
              onClick={onClose}
            >
              Close Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramDetailModal;