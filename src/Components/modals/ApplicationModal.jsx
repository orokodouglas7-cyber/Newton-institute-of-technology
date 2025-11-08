import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import PdfIcon from '../PdfIcon';
import { facultyCourses } from '../../programs';

const ApplicationModal = ({ isOpen, onClose, showNotification }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    faculty: '',
    program: '',
    startDate: '',
    education: '',
    otherEducation: '',
    motivation: '',
    agree: false,
    documents: []
  });
  
  const [formErrors, setFormErrors] = useState({});
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setFormErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleFacultyChange = (e) => {
    const selectedFaculty = e.target.value;
    setFormData(prev => ({
      ...prev,
      faculty: selectedFaculty,
      program: '',
    }));
    setFormErrors(prev => ({ ...prev, faculty: '', program: '' }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    let hasInvalidFiles = false;
    
    const validFiles = files.filter(file => {
      const validTypes = [
        'application/pdf', 
        'application/msword', 
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      const maxSize = 5 * 1024 * 1024; // 5MB
      
      if (!validTypes.includes(file.type)) {
        hasInvalidFiles = true;
        return false;
      }
      
      if (file.size > maxSize) {
        hasInvalidFiles = true;
        return false;
      }
      
      return true;
    });

    setFormData(prev => ({
      ...prev,
      documents: [...prev.documents, ...validFiles]
    }));

    setFormErrors(prev => ({
      ...prev,
      documents: hasInvalidFiles ? 'Some files were invalid (only PDF/DOC/DOCX under 5MB allowed)' : ''
    }));
  };

  const removeDocument = (index) => {
    setFormData(prev => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index)
    }));
    setFormErrors(prev => ({ ...prev, documents: '' }));
  };

  const validateForm = () => {
    let errors = {};
    let isValid = true;

    // Required field validations
    if (!formData.firstName.trim()) { 
      errors.firstName = "Please enter your first name"; 
      isValid = false; 
    }
    
    if (!formData.lastName.trim()) { 
      errors.lastName = "Please enter your last name"; 
      isValid = false; 
    }
    
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) { 
      errors.email = "Please enter a valid email address"; 
      isValid = false; 
    }
    
    if (!formData.phone.trim() || !/^\+?[\d\s-]{10,}$/.test(formData.phone)) { 
      errors.phone = "Please enter a valid phone number"; 
      isValid = false; 
    }
    
    if (!formData.faculty) { 
      errors.faculty = "Please select a faculty"; 
      isValid = false; 
    }
    
    if (!formData.program) { 
      errors.program = "Please select a program"; 
      isValid = false; 
    }
    
    if (!formData.startDate) { 
      errors.startDate = "Please select a start date"; 
      isValid = false; 
    }
    
    if (!formData.education || (formData.education === 'other' && !formData.otherEducation)) { 
      errors.education = "Please select your education level"; 
      isValid = false; 
    }
    
    if (formData.motivation.trim().length < 50) { 
      errors.motivation = "Please tell us about your motivation (minimum 50 characters)"; 
      isValid = false; 
    }
    
    if (!formData.agree) { 
      errors.agree = "You must agree to the terms to continue"; 
      isValid = false; 
    }
    
    if (formData.documents.length === 0) { 
      errors.documents = "Please upload at least one supporting document"; 
      isValid = false; 
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      const formDataToSend = new FormData();
      
      // Append all form fields
      Object.entries(formData).forEach(([key, value]) => {
        if (key === 'documents') {
          formData.documents.forEach(file => {
            formDataToSend.append('documents', file);
          });
        } else if (key !== 'otherEducation' || (key === 'otherEducation' && formData.education === 'other')) {
          formDataToSend.append(key, value);
        }
      });

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setShowSuccessMessage(true);
      showNotification("Application submitted successfully!", "success");
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          faculty: '',
          program: '',
          startDate: '',
          education: '',
          otherEducation: '',
          motivation: '',
          agree: false,
          documents: []
        });
        setShowSuccessMessage(false);
        onClose();
      }, 3000);
    } catch (error) {
      showNotification("Error submitting application", "error");
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getFileIcon = (file) => {
    if (file.type === 'application/pdf') {
      return <PdfIcon className="w-5 h-5 mr-2 text-red-500" />;
    }
    return <i className="fas fa-file-word text-blue-500 mr-2"></i>;
  };

  return (
    <div
      className={`fixed inset-0 bg-[#001f3f]/70 flex items-center justify-center z-[2000] transition-all duration-300 ${
        isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
      onClick={(e) => e.target.id === 'applicationModalOverlay' && onClose()}
      id="applicationModalOverlay"
    >
      <div
        className={`bg-white rounded-xl w-[90%] max-w-[800px] max-h-[90vh] overflow-y-auto shadow-xl relative transition-all duration-300 ${
          isOpen ? 'translate-y-0' : '-translate-y-8'
        }`}
      >
        {/* Modal Header */}
        <div className="bg-[#001f3f] text-white p-6 rounded-t-xl flex justify-between items-center sticky top-0 z-10">
          <h2 className="text-xl font-bold m-0">Admission Application</h2>
          <button
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFE55C]/50"
            onClick={onClose}
            aria-label="Close modal"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 md:p-8">
          <form onSubmit={handleSubmit}>
            {!showSuccessMessage ? (
              <>
                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* First Name */}
                  <div>
                    <label htmlFor="firstName" className="block mb-2 text-sm font-semibold text-[#001f3f]">
                      First Name *
                    </label>
                    <input
                      type="text"
                      className={`w-full px-4 py-3 text-sm border rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#FFE55C]/30 focus:border-[#FFD700] ${
                        formErrors.firstName ? 'border-[#E6C200]' : 'border-[#E9ECEF]'
                      }`}
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="Enter your first name"
                      aria-invalid={!!formErrors.firstName}
                      aria-describedby={formErrors.firstName ? "firstName-error" : undefined}
                    />
                    {formErrors.firstName && (
                      <p id="firstName-error" className="mt-2 text-sm text-[#E6C200]">{formErrors.firstName}</p>
                    )}
                  </div>

                  {/* Last Name */}
                  <div>
                    <label htmlFor="lastName" className="block mb-2 text-sm font-semibold text-[#001f3f]">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      className={`w-full px-4 py-3 text-sm border rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#FFE55C]/30 focus:border-[#FFD700] ${
                        formErrors.lastName ? 'border-[#E6C200]' : 'border-[#E9ECEF]'
                      }`}
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Enter your last name"
                      aria-invalid={!!formErrors.lastName}
                      aria-describedby={formErrors.lastName ? "lastName-error" : undefined}
                    />
                    {formErrors.lastName && (
                      <p id="lastName-error" className="mt-2 text-sm text-[#E6C200]">{formErrors.lastName}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block mb-2 text-sm font-semibold text-[#001f3f]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      className={`w-full px-4 py-3 text-sm border rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#FFE55C]/30 focus:border-[#FFD700] ${
                        formErrors.email ? 'border-[#E6C200]' : 'border-[#E9ECEF]'
                      }`}
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                      aria-invalid={!!formErrors.email}
                      aria-describedby={formErrors.email ? "email-error" : undefined}
                    />
                    {formErrors.email && (
                      <p id="email-error" className="mt-2 text-sm text-[#E6C200]">{formErrors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block mb-2 text-sm font-semibold text-[#001f3f]">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      className={`w-full px-4 py-3 text-sm border rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#FFE55C]/30 focus:border-[#FFD700] ${
                        formErrors.phone ? 'border-[#E6C200]' : 'border-[#E9ECEF]'
                      }`}
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+254 700 000 000"
                      aria-invalid={!!formErrors.phone}
                      aria-describedby={formErrors.phone ? "phone-error" : undefined}
                    />
                    {formErrors.phone && (
                      <p id="phone-error" className="mt-2 text-sm text-[#E6C200]">{formErrors.phone}</p>
                    )}
                  </div>

                  {/* Faculty */}
                  <div>
                    <label htmlFor="faculty" className="block mb-2 text-sm font-semibold text-[#001f3f]">
                      Faculty of Interest *
                    </label>
                    <select
                      className={`w-full px-4 py-3 text-sm border rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#FFE55C]/30 focus:border-[#FFD700] ${
                        formErrors.faculty ? 'border-[#E6C200]' : 'border-[#E9ECEF]'
                      }`}
                      id="faculty"
                      name="faculty"
                      value={formData.faculty}
                      onChange={handleFacultyChange}
                      aria-invalid={!!formErrors.faculty}
                      aria-describedby={formErrors.faculty ? "faculty-error" : undefined}
                    >
                      <option value="" disabled>Select faculty</option>
                      <option value="ict">Information & Communication Technology</option>
                      <option value="beauty">Beauty & Wellness</option>
                      <option value="technical">Plant Operator</option>
                      <option value="creative">Music</option>
                      <option value="driving">Driving School</option>
                    </select>
                    {formErrors.faculty && (
                      <p id="faculty-error" className="mt-2 text-sm text-[#E6C200]">{formErrors.faculty}</p>
                    )}
                  </div>

                  {/* Program */}
                  <div>
                    <label htmlFor="program" className="block mb-2 text-sm font-semibold text-[#001f3f]">
                      Program Choice *
                    </label>
                    <select
                      className={`w-full px-4 py-3 text-sm border rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#FFE55C]/30 focus:border-[#FFD700] ${
                        formErrors.program ? 'border-[#E6C200]' : 'border-[#E9ECEF]'
                      }`}
                      id="program"
                      name="program"
                      value={formData.program}
                      onChange={handleInputChange}
                      disabled={!formData.faculty}
                      aria-invalid={!!formErrors.program}
                      aria-describedby={formErrors.program ? "program-error" : undefined}
                    >
                      <option value="" disabled>Select a program</option>
                      {formData.faculty &&
                        facultyCourses[formData.faculty]?.map((course) => (
                          <option key={course.value} value={course.value}>
                            {course.text}
                          </option>
                        ))}
                    </select>
                    {formErrors.program && (
                      <p id="program-error" className="mt-2 text-sm text-[#E6C200]">{formErrors.program}</p>
                    )}
                  </div>

                  {/* Start Date */}
                  <div>
                    <label htmlFor="startDate" className="block mb-2 text-sm font-semibold text-[#001f3f]">
                      Preferred Start Date *
                    </label>
                    <select
                      className={`w-full px-4 py-3 text-sm border rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#FFE55C]/30 focus:border-[#FFD700] ${
                        formErrors.startDate ? 'border-[#E6C200]' : 'border-[#E9ECEF]'
                      }`}
                      id="startDate"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      aria-invalid={!!formErrors.startDate}
                      aria-describedby={formErrors.startDate ? "startDate-error" : undefined}
                    >
                      <option value="" disabled>Select intake date</option>
                      <option value="feb">February 15, 2025</option>
                      <option value="july">July 22, 2025</option>
                    </select>
                    {formErrors.startDate && (
                      <p id="startDate-error" className="mt-2 text-sm text-[#E6C200]">{formErrors.startDate}</p>
                    )}
                  </div>

                  {/* Education */}
                  <div>
                    <label htmlFor="education" className="block mb-2 text-sm font-semibold text-[#001f3f]">
                      Education Level *
                    </label>
                    <select
                      className={`w-full px-4 py-3 text-sm border rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#FFE55C]/30 focus:border-[#FFD700] ${
                        formErrors.education ? 'border-[#E6C200]' : 'border-[#E9ECEF]'
                      }`}
                      id="education"
                      name="education"
                      value={formData.education}
                      onChange={handleInputChange}
                      aria-invalid={!!formErrors.education}
                      aria-describedby={formErrors.education ? "education-error" : undefined}
                    >
                      <option value="" disabled>Select your highest education</option>
                      <option value="highschool">High School Diploma</option>
                      <option value="diploma">College Diploma</option>
                      <option value="bachelor">Bachelor's Degree</option>
                      <option value="master">Master's Degree</option>
                      <option value="other">Other</option>
                    </select>
                    {formErrors.education && (
                      <p id="education-error" className="mt-2 text-sm text-[#E6C200]">{formErrors.education}</p>
                    )}
                    {formData.education === 'other' && (
                      <div className="mt-2">
                        <input
                          type="text"
                          className={`w-full px-4 py-3 text-sm border rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#FFE55C]/30 focus:border-[#FFD700] ${
                            formErrors.education ? 'border-[#E6C200]' : 'border-[#E9ECEF]'
                          }`}
                          id="otherEducation"
                          name="otherEducation"
                          value={formData.otherEducation}
                          onChange={handleInputChange}
                          placeholder="Please specify your education level"
                          aria-invalid={!!formErrors.education}
                          aria-describedby={formErrors.education ? "education-error" : undefined}
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Motivation */}
                <div className="mb-6">
                  <label htmlFor="motivation" className="block mb-2 text-sm font-semibold text-[#001f3f]">
                    Why are you interested in this program? *
                    <span className="ml-2 text-xs font-normal text-gray-500">
                      ({formData.motivation.length}/50 minimum characters)
                    </span>
                  </label>
                  <textarea
                    className={`w-full px-4 py-3 text-sm border rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#FFE55C]/30 focus:border-[#FFD700] ${
                      formErrors.motivation ? 'border-[#E6C200]' : 'border-[#E9ECEF]'
                    }`}
                    id="motivation"
                    name="motivation"
                    rows="4"
                    value={formData.motivation}
                    onChange={handleInputChange}
                    placeholder="Tell us about your career goals and why you're interested in this program"
                    aria-invalid={!!formErrors.motivation}
                    aria-describedby={formErrors.motivation ? "motivation-error" : undefined}
                  ></textarea>
                  {formErrors.motivation && (
                    <p id="motivation-error" className="mt-2 text-sm text-[#E6C200]">{formErrors.motivation}</p>
                  )}
                </div>

                {/* File Upload */}
                <div className="mb-6">
                  <label htmlFor="documents" className="block mb-2 text-sm font-semibold text-[#001f3f]">
                    Supporting Documents *
                  </label>
                  <p className="mb-3 text-sm text-[#64748b]">
                    Upload your Academic certificates and other relevant documents (PDF, DOC, DOCX, max 5MB each)
                  </p>
                  
                  {/* Display selected files */}
                  {formData.documents.length > 0 && (
                    <div className="mb-4 space-y-2">
                      {formData.documents.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <div className="flex items-center">
                            {getFileIcon(file)}
                            <span className="text-sm">{file.name}</span>
                            <span className="ml-2 text-xs text-gray-500">
                              {(file.size / 1024 / 1024).toFixed(2)}MB
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeDocument(index)}
                            className="text-gray-500 hover:text-red-500"
                            aria-label={`Remove document ${file.name}`}
                          >
                            <i className="fas fa-times"></i>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className="relative">
                    <input
                      type="file"
                      id="documents"
                      name="documents"
                      accept=".pdf,.doc,.docx"
                      multiple
                      onChange={handleFileChange}
                      className="block w-full text-sm text-[#0A192F] bg-white border border-[#E9ECEF] rounded-lg shadow-sm cursor-pointer file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-semibold file:bg-[#F1F5F9] file:text-[#0A192F] hover:file:bg-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#FFE55C]/30 focus:border-[#FFD700] transition-all"
                      aria-invalid={!!formErrors.documents}
                      aria-describedby={formErrors.documents ? "documents-error" : undefined}
                    />
                  </div>
                  {formErrors.documents && (
                    <p id="documents-error" className="mt-2 text-sm text-[#E6C200]">{formErrors.documents}</p>
                  )}
                </div>

                {/* Terms Checkbox */}
                <div className="mb-8">
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        type="checkbox"
                        className={`w-4 h-4 text-[#FFD700] border-[#E9ECEF] rounded focus:ring-[#FFE55C]/50 ${
                          formErrors.agree ? 'border-[#E6C200]' : ''
                        }`}
                        id="agree"
                        name="agree"
                        checked={formData.agree}
                        onChange={handleInputChange}
                        aria-invalid={!!formErrors.agree}
                        aria-describedby={formErrors.agree ? "agree-error" : undefined}
                      />
                    </div>
                    <label htmlFor="agree" className="ml-3 text-sm text-[#001f3f]">
                      I certify that the information provided is accurate and complete. I agree to the{' '}
                      <a href="../TermsOfUse.jsx" className="text-[#0A192F] underline">
                        terms and conditions
                      </a>{' '}
                      *
                    </label>
                  </div>
                  {formErrors.agree && (
                    <p id="agree-error" className="mt-2 text-sm text-[#E6C200]">{formErrors.agree}</p>
                  )}
                </div>

                {/* Form Actions */}
                <div className="flex flex-col-reverse sm:flex-row justify-end gap-4 mt-8">
                  <button
                    type="button"
                    className="px-6 py-3 text-sm font-semibold text-[#001f3f] bg-[#E9ECEF] rounded-lg hover:bg-[#D1D5DB] focus:outline-none focus:ring-2 focus:ring-[#E9ECEF] transition-all disabled:opacity-50"
                    onClick={onClose}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-[#001f3f] bg-[#FFD700] rounded-lg hover:bg-[#FFE55C] focus:outline-none focus:ring-2 focus:ring-[#FFE55C]/50 transition-all disabled:opacity-50 flex items-center justify-center"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <i className="fas fa-spinner fa-spin mr-2"></i>
                        Submitting...
                      </>
                    ) : (
                      'Submit Application'
                    )}
                  </button>
                </div>
              </>
            ) : (
              /* Success Message */
              <div className="bg-[#D4EDDA] text-[#155724] p-6 rounded-lg border-l-4 border-[#28A745]">
                <div className="flex flex-col items-center text-center">
                  <i className="fas fa-check-circle text-4xl text-[#28A745] mb-4"></i>
                  <h3 className="text-lg font-bold mb-2">Application Received!</h3>
                  <p className="text-sm">
                    Thank you for applying to Newton Institute. Our admissions team will review your
                    application and contact you within 3-5 business days with next steps.
                  </p>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApplicationModal;