import { useState } from 'react';
import { FaSpinner, FaCheckCircle } from 'react-icons/fa';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    county: '',
    course: '',
    messageType: 'General Inquiry',
    comments: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    
    validateField(name, formData[name]);
  };

  const validateField = (name, value) => {
    let error = '';
    
    switch (name) {
      case 'firstName':
        if (!value.trim()) error = 'Please enter your first name';
        break;
      case 'lastName':
        if (!value.trim()) error = 'Please enter your last name';
        break;
      case 'email':
        if (!value.trim()) {
          error = 'Please enter your email address';
        } else if (!/^\S+@\S+\.\S+$/.test(value)) {
          error = 'Please enter a valid email address';
        }
        break;
      case 'phone':
        if (!value.trim()) {
          error = 'Please enter your phone number';
        } else if (!/^\+?[\d\s-]{10,}$/.test(value)) {
          error = 'Please enter a valid phone number';
        }
        break;
      case 'country':
        if (!value) error = 'Please select your country';
        break;
      case 'course':
        if (!value) error = 'Please select a course';
        break;
      case 'comments':
        if (!value.trim()) error = 'Please enter your message';
        break;
      default:
        break;
    }
    
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
    
    return !error;
  };

  const validateForm = () => {
    let isValid = true;
    
    Object.keys(formData).forEach(key => {
      if (key !== 'county' && key !== 'messageType') {
        const fieldValid = validateField(key, formData[key]);
        if (!fieldValid) isValid = false;
      }
    });
    
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      phone: true,
      country: true,
      course: true,
      comments: true
    });
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      setTimeout(() => {
        console.log('Form submitted:', formData);
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          country: '',
          county: '',
          course: '',
          messageType: 'General Inquiry',
          comments: ''
        });
        setTouched({});
        
        setTimeout(() => setSubmitSuccess(false), 5000);
      }, 1500);
    }
  };

  return (
    <div className="contact-form-container bg-white p-6 md:p-8 rounded-lg shadow-sm border border-[#E9ECEF] lg:w-1/2">
      <form onSubmit={handleSubmit} className="contact-form" noValidate>
        {submitSuccess && (
          <div className="success-message bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6 flex items-center">
            <FaCheckCircle className="mr-2" />
            Thank you for your message! We'll get back to you within 24-48 hours.
          </div>
        )}
        
        <h3 className="text-2xl font-bold text-[#001f3f] mb-6">Send Us a Message</h3>
        
        <div className="form-row flex flex-col md:flex-row md:space-x-4 mb-4">
          <div className="form-group md:w-1/2 mb-4 md:mb-0">
            <label htmlFor="contactFirstName" className="block text-[#001f3f] font-medium mb-2 required-field">
              First Name
            </label>
            <input
              type="text"
              id="contactFirstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="First name here"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFD700] transition-colors ${errors.firstName ? 'border-red-500' : 'border-[#E9ECEF]'}`}
              required
            />
            {errors.firstName && touched.firstName && (
              <div className="error-message text-red-500 text-sm mt-1">{errors.firstName}</div>
            )}
          </div>
          <div className="form-group md:w-1/2">
            <label htmlFor="contactLastName" className="block text-[#001f3f] font-medium mb-2 required-field">
              Last Name
            </label>
            <input
              type="text"
              id="contactLastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Last name here"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFD700] transition-colors ${errors.lastName ? 'border-red-500' : 'border-[#E9ECEF]'}`}
              required
            />
            {errors.lastName && touched.lastName && (
              <div className="error-message text-red-500 text-sm mt-1">{errors.lastName}</div>
            )}
          </div>
        </div>
        
        <div className="form-group mb-4">
          <label htmlFor="contactEmail" className="block text-[#001f3f] font-medium mb-2 required-field">
            Email Address
          </label>
          <input
            type="email"
            id="contactEmail"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Add email"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFD700] transition-colors ${errors.email ? 'border-red-500' : 'border-[#E9ECEF]'}`}
            required
          />
          {errors.email && touched.email && (
            <div className="error-message text-red-500 text-sm mt-1">{errors.email}</div>
          )}
        </div>
        
        <div className="form-group mb-4">
          <label htmlFor="contactPhone" className="block text-[#001f3f] font-medium mb-2 required-field">
            Telephone number
          </label>
          <input
            type="tel"
            id="contactPhone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g., +254 713 584 858"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFD700] transition-colors ${errors.phone ? 'border-red-500' : 'border-[#E9ECEF]'}`}
            required
          />
          {errors.phone && touched.phone && (
            <div className="error-message text-red-500 text-sm mt-1">{errors.phone}</div>
          )}
        </div>
        
        <div className="form-row flex flex-col md:flex-row md:space-x-4 mb-4">
          <div className="form-group md:w-1/2 mb-4 md:mb-0">
            <label htmlFor="contactCountry" className="block text-[#001f3f] font-medium mb-2 required-field">
              Country
            </label>
            <select
              id="contactCountry"
              name="country"
              value={formData.country}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFD700] transition-colors ${errors.country ? 'border-red-500' : 'border-[#E9ECEF]'}`}
              required
            >
              <option value="">Select your country</option>
              <option value="Kenya">Kenya</option>
              <option value="Uganda">Uganda</option>
              <option value="Tanzania">Tanzania</option>
              <option value="Rwanda">Rwanda</option>
              <option value="Burundi">Burundi</option>
              <option value="South Sudan">South Sudan</option>
              <option value="Ethiopia">Ethiopia</option>
              <option value="Somalia">Somalia</option>
              <option value="Other">Other</option>
            </select>
            {errors.country && touched.country && (
              <div className="error-message text-red-500 text-sm mt-1">{errors.country}</div>
            )}
          </div>
          <div className="form-group md:w-1/2">
            <label htmlFor="contactCounty" className="block text-[#001f3f] font-medium mb-2">
              County (for Kenyan residents)
            </label>
            <input
              type="text"
              id="contactCounty"
              name="county"
              value={formData.county}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="County of residence"
              className="w-full px-4 py-2 border border-[#E9ECEF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFD700] transition-colors"
            />
          </div>
        </div>
        
        <div className="form-group mb-4">
          <label htmlFor="contactCourse" className="block text-[#001f3f] font-medium mb-2 required-field">
            Select Course of Interest
          </label>
          <select
            id="contactCourse"
            name="course"
            value={formData.course}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFD700] transition-colors ${errors.course ? 'border-red-500' : 'border-[#E9ECEF]'}`}
            required
          >
            <option value="">Select course</option>
            <option value="ICT">Information and Communication Technology (ICT)</option>
            <option value="Beauty">Beauty & Wellness</option>
            <option value="Plant Operator">Plant Operator</option>
            <option value="Music">Music</option>
            <option value="Driving">Driving</option>
          </select>
          {errors.course && touched.course && (
            <div className="error-message text-red-500 text-sm mt-1">{errors.course}</div>
          )}
        </div>
        
        <div className="form-group mb-4">
          <label htmlFor="contactMessageType" className="block text-[#001f3f] font-medium mb-2">
            Message Type
          </label>
          <select
            id="contactMessageType"
            name="messageType"
            value={formData.messageType}
            onChange={handleChange}
            onBlur={handleBlur}
            className="w-full px-4 py-2 border border-[#E9ECEF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFD700] transition-colors"
          >
            <option value="General Inquiry">General Inquiry</option>
            <option value="Admissions">Admissions</option>
            <option value="Course Information">Course Information</option>
            <option value="Fee Structure">Fee Structure</option>
            <option value="Scholarships">Scholarships</option>
            <option value="Feedback">Feedback</option>
            <option value="Complaint">Complaint</option>
          </select>
        </div>
        
        <div className="form-group mb-6">
          <label htmlFor="contactComments" className="block text-[#001f3f] font-medium mb-2 required-field">
            Your Message
          </label>
          <textarea
            id="contactComments"
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Please provide details about your inquiry..."
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFD700] transition-colors ${errors.comments ? 'border-red-500' : 'border-[#E9ECEF]'}`}
            rows="4"
            required
          ></textarea>
          {errors.comments && touched.comments && (
            <div className="error-message text-red-500 text-sm mt-1">{errors.comments}</div>
          )}
        </div>
        
        <div className="form-group text-center">
          <button
            type="submit"
            className="btn btn-primary bg-[#001f3f] hover:bg-[#162C4F] text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[#001f3f]/30 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:hover:shadow-none"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center">
                <FaSpinner className="animate-spin mr-2" />
                Sending...
              </span>
            ) : (
              <span>Send Message</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;