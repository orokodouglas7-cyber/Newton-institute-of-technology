import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFileAlt,
  faGraduationCap,
  faClock,
  faPhone,
  faEnvelope,
  faMapMarkerAlt
} from '@fortawesome/free-solid-svg-icons';
import ApplicationModal from '../Components/modals/ApplicationModal';
import Notification from '../Components/Notification';
import PdfIcon from '../Components/PdfIcon';
import backgroundImage from '../assets/hero contact.jpg';

const AdmissionsPage = () => {
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [notification, setNotification] = useState({
    show: false,
    message: '',
    type: 'info'
  });
  const [downloading, setDownloading] = useState(false);

  const PDF_FILES = {
    FEE_STRUCTURE: '/assets/files/NIT_KENYA_COURSE_BOOKLET AND FEE STRUCTURE.pdf',
  };

  const showNotification = (message, type = 'info', duration = 3000) => {
    setNotification({
      show: true,
      message,
      type,
      duration
    });
  };

  const dismissNotification = () => {
    setNotification(prev => ({ ...prev, show: false }));
  };

  const openApplicationModal = () => {
    setIsApplicationModalOpen(true);
  };

  const closeApplicationModal = () => {
    setIsApplicationModalOpen(false);
  };

  const downloadPdf = (pdfPath, fileName) => {
    setDownloading(true);
    showNotification(`Preparing ${fileName} download...`, 'info');

    try {
      const link = document.createElement('a');
      link.href = pdfPath;
      link.download = fileName || pdfPath.split('/').pop();
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showNotification(`${fileName} downloaded successfully!`, 'success');
    } catch (error) {
      console.error('Download failed:', error);
      showNotification(`Failed to download ${fileName}`, 'error');
    } finally {
      setTimeout(() => setDownloading(false), 1000);
    }
  };

  return (
    <div id="admissions" className="min-h-screen bg-[#F8F9FA] overflow-x-hidden w-full">
      {/* Hero Section - Fixed responsive issues */}
      <div className="relative text-white py-6 px-4 text-center w-full">
  <figure className="absolute inset-0 z-0 m-0 overflow-hidden">
    <img 
      src={backgroundImage} 
      alt="N.I.T Campus background"
      className="w-full h-full object-cover"
      loading="lazy"
      decoding="async"
    />
    <div className="absolute inset-0 bg-[#001f3f]/80 mix-blend-multiply"></div>
  </figure>

  <div className="max-w-4xl mx-auto relative z-10 px-4 w-full">
    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 break-words">
      Admissions at <span className="text-yellow-400">N.I.T</span>
    </h1>
    <p className="text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 break-words">
      Your career begins here - Start your journey to excellence. Discover our programs, admission requirements, and how to apply.
    </p>
  </div>
</div>

      <div className="py-8 md:py-12 w-full">
        <div className="container mx-auto px-4 sm:px-6 w-full max-w-[1200px]">
          <div className="text-center mb-8 md:mb-12 w-full">
            <h2 className="relative inline-block mb-4 md:mb-6 text-xl md:text-2xl font-bold text-[#001f3f] leading-tight break-words">
              Admissions Process
              <span className="absolute bottom-[-8px] md:bottom-[-12px] left-1/2 -translate-x-1/2 w-[60px] md:w-[80px] h-[3px] md:h-[4px] bg-[#d4af37] rounded-full"></span>
            </h2>
            <p className="max-w-[700px] mx-auto text-[#64748b] text-sm md:text-base break-words px-2">
              Everything you need to know to begin your educational journey with us
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 w-full">
            {/* Application Steps with Download Button Below */}
            <section className="application-guide w-full">
              <h3 className="text-lg md:text-xl font-bold text-[#001f3f] mb-4 md:mb-6 break-words">Application Steps</h3>
              <div className="grid gap-4 md:gap-6 mb-6 md:mb-8 w-full">
                {[
                  { number: 1, title: "Explore Programs", description: "Review our course offerings to find the perfect match for your career goals" },
                  { number: 2, title: "Check Requirements", description: "Ensure you meet the admission criteria for your chosen program" },
                  { number: 3, title: "Submit Application", description: "Complete our online application form with your details" },
                  { number: 4, title: "Admission Interview", description: "Participate in a consultation with our admissions team" }
                ].map(step => (
                  <div key={step.number} className="flex items-start bg-white p-4 md:p-6 rounded-lg shadow-sm border border-[#E9ECEF] transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] hover:translate-y-[-2px] md:hover:translate-y-[-3px] hover:shadow-md hover:border-[#FFD700] w-full">
                    <div className="bg-[#d4af37] text-white w-8 h-8 md:w-[42px] md:h-[42px] rounded-full flex items-center justify-center font-bold mr-4 md:mr-6 flex-shrink-0 text-xs md:text-sm shadow-md shadow-[#FFD700]/30">
                      {step.number}
                    </div>
                    <div className="step-content flex-1 min-w-0">
                      <h4 className="mb-1 md:mb-2 text-[#001f3f] text-sm md:text-base font-bold break-words">{step.title}</h4>
                      <p className="text-[#64748b] text-xs md:text-sm break-words">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Fee Structure Download Button */}
              <div className="bg-[#F8F9FA] border border-[#E9ECEF] rounded-lg p-4 md:p-6 text-center w-full">
                <h4 className="text-[#001f3f] font-bold mb-2 md:mb-3 break-words">Download Fee Structure</h4>
                <p className="text-[#64748b] text-xs md:text-sm mb-3 md:mb-4 break-words">
                  Get complete details about tuition fees, payment plans, and scholarship opportunities
                </p>
                <button
                  onClick={() => downloadPdf(PDF_FILES.FEE_STRUCTURE, "NIT-Fee-Structure.pdf")}
                  disabled={downloading}
                  className="bg-[#001f3f] hover:bg-[#162C4F] disabled:bg-gray-400 text-white font-medium py-2 md:py-3 px-4 md:px-6 rounded-full flex items-center gap-2 transition-all shadow-md hover:shadow-lg mx-auto text-sm md:text-base w-full max-w-xs justify-center"
                >
                  {downloading ? (
                    <>
                      <div className="animate-spin rounded-full h-3 w-3 md:h-4 md:w-4 border-b-2 border-white"></div>
                      Downloading...
                    </>
                  ) : (
                    <>
                      <PdfIcon />
                      Download Fee Structure
                    </>
                  )}
                </button>
              </div>
            </section>

            {/* Programs & Duration - Fixed table responsiveness */}
            <section className="fee-structure w-full">
              <h3 className="text-lg md:text-xl font-bold text-[#001f3f] mb-4 md:mb-6 break-words">Programs & Duration</h3>
              <div className="overflow-x-auto w-full">
                <table className="w-full border-separate border-spacing-0 mt-4 md:mt-6 shadow-sm rounded-lg overflow-hidden border border-[#E9ECEF] min-w-[300px]">
                  <thead>
                    <tr>
                      <th className="p-3 md:p-4 lg:p-6 text-left bg-[#001f3f] text-white font-semibold uppercase text-xs md:text-[0.833rem] tracking-wider break-words">Program</th>
                      <th className="p-3 md:p-4 lg:p-6 text-left bg-[#001f3f] text-white font-semibold uppercase text-xs md:text-[0.833rem] tracking-wider break-words">Duration</th>
                      <th className="p-3 md:p-4 lg:p-6 text-left bg-[#001f3f] text-white font-semibold uppercase text-xs md:text-[0.833rem] tracking-wider break-words">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { program: "Full Stack Development", duration: "8 months", details: "Comprehensive web development" },
                      { program: "Plant Operator", duration: "6 months", details: "Industrial operations training" },
                      { program: "Cosmetology", duration: "12 months", details: "Beauty and skincare expertise" },
                      { program: "Music Production", duration: "6 months", details: "Audio engineering and production" },
                      { program: "Cyber Security", duration: "6 months", details: "Network security and defense" },
                      { program: "Driving Certification", duration: "2 months", details: "Professional driving skills" }
                    ].map((row, index) => (
                      <tr key={index} className="hover:bg-[#F8F9FA]">
                        <td className="p-3 md:p-4 lg:p-6 text-left border-b border-[#E9ECEF] text-sm break-words">{row.program}</td>
                        <td className="p-3 md:p-4 lg:p-6 text-left border-b border-[#E9ECEF] text-sm break-words">{row.duration}</td>
                        <td className="p-3 md:p-4 lg:p-6 text-left border-b border-[#E9ECEF] text-sm break-words">{row.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-[#F8F9FA] text-[#001f3f] py-2 md:py-3 px-4 md:px-6 rounded-lg mt-4 md:mt-6 font-medium border-l-4 border-[#FFD700] flex items-center gap-2 text-sm md:text-base break-words">
                <FontAwesomeIcon icon={faGraduationCap} className="flex-shrink-0" />
                Scholarships and flexible payment plans available for qualified students
              </div>
            </section>

            {/* Intake Calendar - Fixed responsive grid */}
            <section className="intake-calendar w-full">
              <h3 className="text-lg md:text-xl font-bold text-[#001f3f] mb-4 md:mb-6 break-words">Main Intakes</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-6 w-full">
                {[
                  { month: "FEBRUARY", date: "15" },
                  { month: "JULY", date: "22" }
                ].map((intake, index) => (
                  <div key={index} className="bg-[#001f3f] text-white text-center p-4 md:p-6 rounded-lg transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] shadow-sm cursor-default hover:translate-y-[-2px] md:hover:translate-y-[-3px] hover:shadow-md hover:bg-[#162C4F] w-full">
                    <div className="font-semibold mb-1 md:mb-2 uppercase tracking-wider text-sm md:text-base break-words">{intake.month}</div>
                    <div className="text-2xl md:text-[2.75rem] font-bold leading-none break-words">{intake.date}</div>
                  </div>
                ))}
              </div>
              <p className="mt-4 md:mt-6 font-medium text-[#64748b] text-sm md:text-base break-words">
                <FontAwesomeIcon icon={faClock} className="mr-2 flex-shrink-0" />
                <strong>Application Deadlines:</strong> 6 weeks before each intake date
              </p>
            </section>

            {/* Support Contacts - Fixed responsive layout */}
            <section className="support-contacts w-full">
              <h3 className="text-lg md:text-xl font-bold text-[#001f3f] mb-4 md:mb-6 break-words">Admissions Support</h3>
              <div className="bg-white rounded-lg shadow-sm border border-[#E9ECEF] p-4 md:p-6 space-y-3 md:space-y-4 w-full">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="bg-[#001f3f] text-white p-2 md:p-3 rounded-full flex-shrink-0">
                    <FontAwesomeIcon icon={faPhone} className="text-sm md:text-base" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-[#001f3f] text-sm md:text-base break-words">Phone Support</h4>
                    <p className="text-[#64748b] text-xs md:text-sm break-words">+254 713 584858</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="bg-[#001f3f] text-white p-2 md:p-3 rounded-full flex-shrink-0">
                    <FontAwesomeIcon icon={faEnvelope} className="text-sm md:text-base" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-[#001f3f] text-sm md:text-base break-words">Email Support</h4>
                    <p className="text-[#64748b] text-xs md:text-sm break-words">newtoninstituteoftechnology@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="bg-[#001f3f] text-white p-2 md:p-3 rounded-full flex-shrink-0">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="text-sm md:text-base" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-[#001f3f] text-sm md:text-base break-words">Visit Us</h4>
                    <p className="text-[#64748b] text-xs md:text-sm break-words">Mon-Fri, 8:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Single Call-to-Action Section - Fixed responsive layout */}
          <div className="text-center mt-8 md:mt-12 lg:mt-16 pt-6 md:pt-8 border-t border-gray-200 w-full">
            <h3 className="text-xl md:text-2xl font-bold text-[#001f3f] mb-4 md:mb-6 break-words">Ready to Apply?</h3>
            <p className="max-w-2xl mx-auto text-gray-600 mb-6 md:mb-8 text-sm md:text-base break-words px-4">
              Begin your application process today. You'll receive the fee structure and begin your application in one simple step.
            </p>
            <div className="flex justify-center">
              <button
                onClick={openApplicationModal}
                className="bg-[#FFD700] hover:bg-[#E5C100] text-[#001f3f] font-medium py-2 md:py-3 px-6 md:px-8 rounded-full flex items-center gap-2 transition-all shadow-md hover:shadow-lg text-sm md:text-base w-full max-w-xs justify-center"
              >
                <FontAwesomeIcon icon={faFileAlt} />
                Begin Your Application
              </button>
            </div>
            <p className="text-xs md:text-sm text-gray-500 mt-3 md:mt-4 break-words">
              Your career begins here - Join Newton Institute of Technology today
            </p>
          </div>
        </div>
      </div>

      {/* Maintained all original components */}
      <ApplicationModal
        isOpen={isApplicationModalOpen}
        onClose={closeApplicationModal}
        showNotification={showNotification}
      />

      <Notification
        notification={notification}
        onDismiss={dismissNotification}
      />
    </div>
  );
};

export default AdmissionsPage;