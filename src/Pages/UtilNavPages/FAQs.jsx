import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronDown,
  faChevronUp,
  faSearch,
  faDownload,
  faQuestionCircle,
  faEnvelope,
  faUser,
  faFileAlt,
} from "@fortawesome/free-solid-svg-icons";

const FAQs = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Admissions",
    message: "",
  });
  const [formErrors, setFormErrors] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState({
    submitting: false,
    success: false,
    error: false,
    errorMessage: "",
  });

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      name: "",
      email: "",
      message: "",
    };

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      valid = false;
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
      valid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
      valid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Question is required";
      valid = false;
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Question must be at least 10 characters";
      valid = false;
    }

    setFormErrors(newErrors);
    return valid;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setFormStatus({
      submitting: true,
      success: false,
      error: false,
      errorMessage: "",
    });

    try {
      const response = await fetch("https://formspree.io/f/mblyjkaa", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormStatus({
          submitting: false,
          success: true,
          error: false,
          errorMessage: "",
        });
        setFormData({
          name: "",
          email: "",
          subject: "Admissions",
          message: "",
        });
        setTimeout(() => {
          setFormStatus((prev) => ({ ...prev, success: false }));
        }, 5000);
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      setFormStatus({
        submitting: false,
        success: false,
        error: true,
        errorMessage:
          error.message ||
          "There was an error submitting your form. Please try again.",
      });
    }
  };

  // Updated FAQs to include required topics
  const faqs = [
    {
      question: "How do I apply for admission?",
      answer:
        "You can apply through our online application portal. Visit our admissions page for admission guidelines, select your program, upload required documents, and submit your application. Our admissions team will review your application and contact you within 10 business days.",
      category: "Admissions",
    },
    {
      question: "What courses and programs do you offer?",
      answer:
        "We offer a wide range of certificate, diploma, and professional development courses in fields including Information Technology, Business Management, Hospitality, Healthcare, and Technical Skills. Each program is designed with industry relevance and practical skills in mind.",
      category: "Courses",
    },
    {
      question: "What is the duration of your programs?",
      answer:
        "Program durations vary: Certificate courses typically take 3-6 months, Diploma programs range from 12-24 months, and specialized professional courses can be 1-3 months. Specific duration details are available in each program's information sheet.",
      category: "Duration",
    },
    {
      question: "What certifications will I receive upon completion?",
      answer:
        "Upon successful completion, you'll receive either a Newton Institute Certificate, Diploma, or Professional Certification depending on your program. All our certifications are recognized by industry partners and include both theoretical knowledge and practical skills assessment.",
      category: "Certifications",
    },
    {
      question: "What are the career outcomes after completing your programs?",
      answer:
        "Our graduates have excellent employment outcomes with over 85% securing relevant positions within 6 months of completion. Career paths include roles in IT support, business administration, healthcare assistance, hospitality management, and various technical fields. We provide career guidance and placement support.",
      category: "Career Outcomes",
    },
    {
      question: "What scholarships are available?",
      answer:
        "We offer merit-based scholarships for high-achieving students, need-based financial aid, and industry-sponsored scholarships. Check our scholarships page for details and application deadlines.",
      category: "Fees",
    },
    {
      question: "Are there accommodation options?",
      answer:
        "Yes, we have on-campus housing options as well as partnerships with nearby student accommodation providers. Our housing office can assist you in finding accommodation that fits your budget and preferences.",
      category: "Accommodation",
    },
    {
      question: "What student support services do you offer?",
      answer:
        "We provide academic advising, career counseling, mental health support, disability services, tutoring, and international student support.",
      category: "Campus Life",
    },
    {
      question: "Can I transfer credits from another institution?",
      answer:
        "Yes, we accept credit transfers from accredited institutions. Submit your official transcripts for evaluation. The number of credits accepted depends on program requirements and course equivalency.",
      category: "Academics",
    },
    {
      question: "What are the application deadlines?",
      answer:
        "Deadlines vary by program. Generally, fall semester applications are due by June 1st, and spring semester applications by November 1st. Some competitive programs may have earlier deadlines.",
      category: "Admissions",
    },
    {
      question: "Do you offer online or hybrid programs?",
      answer:
        "Yes, we offer several fully online programs and hybrid options that combine online and in-person learning. Check our programs page for details on delivery formats.",
      category: "Courses",
    },
    {
      question: "What technology requirements are needed for online learning?",
      answer:
        "You'll need a reliable computer with webcam, stable internet connection, and current operating system. Specific programs may have additional requirements which will be listed in the program details.",
      category: "Courses",
    },
    {
      question: "Are there internship or co-op opportunities?",
      answer:
        "Most of our programs include internship or co-op components. Our career services department works with industry partners to provide valuable work experience opportunities that often lead to full-time employment.",
      category: "Career Outcomes",
    },
    {
      question: "What career services do you provide?",
      answer:
        "We offer resume reviews, mock interviews, career fairs, networking events, and job placement assistance. Our alumni also have access to career services for life.",
      category: "Career Outcomes",
    },
    {
      question: "How can I download the complete fee structure?",
      answer:
        "You can download our comprehensive fee structure PDF document from the admissions section of our website. The document includes detailed breakdowns of tuition fees, accommodation costs, and other associated expenses for all programs.",
      category: "Fees",
    },
    {
      question: "What payment options are available for tuition?",
      answer:
        "We accept various payment methods including payment plans, financial aid, scholarships, and third-party sponsors. Monthly installment plans are available through our student accounts office.",
      category: "Fees",
    },
    {
      question: "Are there opportunities for practical training?",
      answer:
        "Yes, all our programs include hands-on practical training components. We have modern labs, simulation centers, and industry partnerships that provide real-world experience essential for your career development.",
      category: "Courses",
    },
  ];

  // Filter FAQs based on search term and selected category
  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      !selectedCategory || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Updated categories to include new topics
  const categories = [
    "Admissions",
    "Courses",
    "Duration",
    "Certifications",
    "Career Outcomes",
    "Fees",
    "Accommodation",
    "Campus Life",
  ];

  return (
    <div id="faqs" className="page">
      <section className="bg-gradient-to-br from-gray-50 via-white to-blue-50/30 py-8 px-4 sm:px-6 lg:px-8 pb-24 sm:pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl mb-4 sm:mb-6 shadow-lg">
              <FontAwesomeIcon
                icon={faQuestionCircle}
                className="text-[#001f3f] text-2xl sm:text-3xl"
              />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#001f3f] mb-3 sm:mb-4">
              Frequently Asked Questions
            </h1>
            <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] mx-auto mb-4 sm:mb-6 rounded-full"></div>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Find answers to common questions about admissions, courses,
              duration, certifications, and career outcomes.
            </p>

            {/* Fee Structure Download Note - Enhanced */}
            <div className="mt-8 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl p-4 sm:p-6 max-w-4xl mx-auto shadow-xl hover:shadow-2xl transition-all duration-300 border border-[#ffd700]/20">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
                <div className="flex items-center gap-4 flex-1">
                  <div className="hidden sm:flex items-center justify-center w-12 h-12 bg-[#ffd700] rounded-xl shadow-lg">
                    <FontAwesomeIcon
                      icon={faDownload}
                      className="text-[#001f3f] text-lg"
                    />
                  </div>
                  <div className="text-center md:text-left">
                    <p className="text-white font-semibold text-lg md:text-xl mb-1">
                      Download Complete Fee Structure
                    </p>
                    <p className="text-blue-100 text-sm md:text-base">
                      Get detailed breakdowns of tuition fees, payment plans,
                      and scholarship information.
                    </p>
                  </div>
                </div>
                <a
                  href="/public/assets/files/NIT_KENYA_COURSE_BOOKLET AND FEE STRUCTURE.pdf"
                  download="NIT_KENYA_COURSE_BOOKLET AND FEE STRUCTURE.pdf"
                  className="bg-[#ffd700] text-[#001f3f] px-6 py-3 rounded-xl font-semibold hover:bg-[#ffed4e] transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg whitespace-nowrap flex items-center gap-2 shadow-lg"
                >
                  <FontAwesomeIcon icon={faDownload} />
                  Download PDF
                </a>
              </div>
            </div>
          </div>

          {/* Search and Filter Section */}
          <div className="max-w-6xl mx-auto mb-6 sm:mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-200/50 mb-6 hover:shadow-xl transition-all duration-300">
              <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
                {/* Search Bar */}
                <div className="flex-1 w-full">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FontAwesomeIcon
                        icon={faSearch}
                        className="text-gray-400 text-sm"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Search questions... (e.g., 'admissions', 'fees', 'courses')"
                      className="block w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#ffd700] focus:border-transparent transition-all text-sm md:text-base hover:bg-white"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                {/* Results Count */}
                <div className="text-sm text-gray-600 bg-gray-100 px-3 py-2 rounded-lg whitespace-nowrap shadow-sm">
                  {filteredFaqs.length}{" "}
                  {filteredFaqs.length === 1 ? "result" : "results"}
                </div>
              </div>

              {/* Category Filters - Enhanced */}
              <div className="mt-4 sm:mt-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <FontAwesomeIcon
                    icon={faFileAlt}
                    className="text-[#001f3f]"
                  />
                  Filter by Category:
                </h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center gap-2 ${
                      !selectedCategory
                        ? "bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white shadow-lg -translate-y-0.5"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md border border-gray-200"
                    }`}
                  >
                    <span>All Categories</span>
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center gap-2 ${
                        selectedCategory === category
                          ? "bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white shadow-lg -translate-y-0.5"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md border border-gray-200"
                      }`}
                    >
                      <span>{category}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* FAQs Grid */}
          <div className="max-w-6xl mx-auto mb-8 sm:mb-12">
            {filteredFaqs.length === 0 ? (
              <div className="text-center py-12 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-[#001f3f] mb-3">No Results Found</h3>
                <p className="text-gray-600 mb-6 text-lg">
                  No FAQs found matching your search criteria.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory(null);
                  }}
                  className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white px-6 py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-3 sm:gap-4">
                {filteredFaqs.map((faq, index) => (
                  <div
                    key={index}
                    className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden transition-all duration-300 border-2 hover:-translate-y-0.5 ${
                      activeIndex === index
                        ? "border-[#001f3f] shadow-xl transform -translate-y-1"
                        : "border-transparent hover:shadow-xl hover:border-gray-200"
                    }`}
                  >
                    <div
                      className={`p-4 sm:p-6 cursor-pointer flex justify-between items-start gap-4 ${
                        activeIndex === index
                          ? "bg-gradient-to-r from-[#001f3f] to-[#0f3a6b]"
                          : "bg-white hover:bg-gray-50"
                      } transition-colors`}
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={activeIndex === index}
                      aria-controls={`faq-${index}`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              activeIndex === index
                                ? "bg-[#ffd700] text-[#001f3f] shadow-md"
                                : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {faq.category}
                          </span>
                        </div>
                        <h3
                          className={`font-semibold text-left ${
                            activeIndex === index
                              ? "text-white text-lg sm:text-xl"
                              : "text-[#001f3f] text-base sm:text-lg"
                          }`}
                        >
                          {faq.question}
                        </h3>
                      </div>
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          activeIndex === index
                            ? "bg-[#ffd700] text-[#001f3f] rotate-180 shadow-lg"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        <FontAwesomeIcon
                          icon={
                            activeIndex === index ? faChevronUp : faChevronDown
                          }
                          className="text-sm transition-transform duration-300"
                        />
                      </div>
                    </div>
                    <div
                      id={`faq-${index}`}
                      className={`px-4 sm:px-6 transition-all duration-300 overflow-hidden ${
                        activeIndex === index
                          ? "max-h-96 py-4 sm:py-6"
                          : "max-h-0 py-0"
                      }`}
                    >
                      <div className="prose prose-sm max-w-none">
                        <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Contact Form - Enhanced */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-8 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-300">
              <div className="text-center mb-6 sm:mb-8">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl mb-3 sm:mb-4 shadow-lg">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="text-[#001f3f] text-lg sm:text-xl"
                  />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#001f3f] mb-2 sm:mb-3">
                  Still Have Questions?
                </h3>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                  Can't find what you're looking for? Contact our support team
                  for personalized assistance.
                </p>
              </div>

              {/* Status Messages */}
              {formStatus.success && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 flex items-center gap-3 shadow-md">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-sm shadow-sm">
                    ✓
                  </div>
                  <div>
                    <p className="font-semibold">Thank you!</p>
                    <p>
                      Your question has been submitted successfully. We'll get
                      back to you within 24-48 hours.
                    </p>
                  </div>
                </div>
              )}
              {formStatus.error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 flex items-center gap-3 shadow-md">
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-sm shadow-sm">
                    !
                  </div>
                  <div>
                    <p className="font-semibold">Submission Error</p>
                    <p>{formStatus.errorMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="support-name"
                      className="block text-[#001f3f] font-semibold text-sm"
                    >
                      Your Name *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FontAwesomeIcon
                          icon={faUser}
                          className="text-gray-400 text-sm"
                        />
                      </div>
                      <input
                        type="text"
                        id="support-name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        required
                        className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ffd700] focus:border-transparent transition-all text-sm md:text-base hover:border-gray-400 ${
                          formErrors.name
                            ? "border-red-500 bg-red-50"
                            : "border-gray-300 bg-white"
                        }`}
                      />
                    </div>
                    {formErrors.name && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <span>⚠</span> {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="support-email"
                      className="block text-[#001f3f] font-semibold text-sm"
                    >
                      Your Email *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FontAwesomeIcon
                          icon={faEnvelope}
                          className="text-gray-400 text-sm"
                        />
                      </div>
                      <input
                        type="email"
                        id="support-email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        required
                        className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ffd700] focus:border-transparent transition-all text-sm md:text-base hover:border-gray-400 ${
                          formErrors.email
                            ? "border-red-500 bg-red-50"
                            : "border-gray-300 bg-white"
                        }`}
                      />
                    </div>
                    {formErrors.email && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <span>⚠</span> {formErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="support-subject"
                    className="block text-[#001f3f] font-semibold text-sm"
                  >
                    Inquiry Subject
                  </label>
                  <select
                    id="support-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ffd700] focus:border-transparent text-sm md:text-base bg-white appearance-none hover:border-gray-400 transition-colors"
                  >
                    <option value="Admissions">Admissions Process</option>
                    <option value="Courses">Courses & Programs</option>
                    <option value="Fees">Fees & Payment</option>
                    <option value="Certifications">Certifications</option>
                    <option value="Career Support">Career Support</option>
                    <option value="Other">Other Inquiry</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="support-message"
                    className="block text-[#001f3f] font-semibold text-sm"
                  >
                    Your Question *
                  </label>
                  <textarea
                    id="support-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Please provide detailed information about your question or concern..."
                    required
                    rows="5"
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ffd700] focus:border-transparent transition-all text-sm md:text-base resize-none hover:border-gray-400 ${
                      formErrors.message
                        ? "border-red-500 bg-red-50"
                        : "border-gray-300 bg-white"
                    }`}
                  ></textarea>
                  {formErrors.message && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <span>⚠</span> {formErrors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={formStatus.submitting}
                    className={`bg-gradient-to-r from-[#ffd700] to-[#ffed4e] text-[#001f3f] px-6 sm:px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2 min-w-[160px] justify-center shadow-lg ${
                      formStatus.submitting
                        ? "opacity-70 cursor-not-allowed"
                        : "hover:from-[#ffed4e] hover:to-[#ffd700]"
                    }`}
                  >
                    {formStatus.submitting ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-2 h-4 w-4 text-[#001f3f]"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faEnvelope} />
                        Send Message
                      </>
                    )}
                  </button>
                  <p className="text-xs text-gray-500 text-center sm:text-left">
                    * Required fields. We typically respond within 24-48 hours.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQs;