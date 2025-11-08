import { useState } from 'react';

const MobileMoneyForm = ({ onMobileMoneyClick, amount, programType }) => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [mobileNetwork, setMobileNetwork] = useState('');
  const [studentName, setStudentName] = useState('');
  const [showAllPrograms, setShowAllPrograms] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [copiedField, setCopiedField] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // All payment details for each program
  const paymentDetails = {
    ict: {
      paybill: '529914',
      account: '478',
      bank: 'KINGDOM BANK',
      color: 'blue',
      icon: '💻',
      programName: 'ICT & Music Programs',
      description: 'For all ICT, Music, and related programs'
    },
    driving: {
      paybill: '529914', 
      account: '1267',
      bank: 'KINGDOM BANK',
      color: 'gold',
      icon: '🚜',
      programName: 'Driving & Plant Operator',
      description: 'For Driving, Plant Operator, and heavy equipment programs'
    },
    hairdressing: {
      paybill: '880100',
      account: '9354090019',
      bank: 'NCBA BANK',
      color: 'purple',
      icon: '💇',
      programName: 'Hair Dressing & Beauty Therapy',
      description: 'For Hair Dressing, Beauty Therapy, and cosmetology programs'
    }
  };

  const currentDetails = paymentDetails[programType] || paymentDetails.ict;

  const allProgramDetails = {
    ict: {
      paybill: '529914',
      account: '478-Your Name',
      bank: 'KINGDOM BANK',
      icon: '💻',
      programName: 'ICT & Music Programs'
    },
    driving: {
      paybill: '529914',
      account: '1267-Your Name', 
      bank: 'KINGDOM BANK',
      icon: '🚜',
      programName: 'Driving & Plant Operator'
    },
    hairdressing: {
      paybill: '880100',
      account: '9354090019',
      bank: 'NCBA BANK',
      icon: '💇',
      programName: 'Hair Dressing & Beauty Therapy'
    }
  };

  const handleMobileNumberChange = (e) => {
    setMobileNumber(e.target.value);
  };

  const handleMobileNetworkChange = (e) => {
    setMobileNetwork(e.target.value);
  };

  const handleStudentNameChange = (e) => {
    setStudentName(e.target.value);
  };

  const handleCopyToClipboard = async (text, fieldName) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(''), 2000);
    } catch (err) {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(''), 2000);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }
    
    if (!mobileNumber || mobileNumber.length < 9) {
      newErrors.mobileNumber = 'Please enter a valid mobile number';
    }
    
    if (!mobileNetwork) {
      newErrors.mobileNetwork = 'Please select a mobile network';
    }

    if (programType !== 'hairdressing' && !studentName.trim()) {
      newErrors.studentName = 'Please enter your full name';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setShowConfirmationModal(true);
    }
  };

  const handleConfirmPayment = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowConfirmationModal(false);
      onMobileMoneyClick();
    }, 2000);
  };

  const handlePrintInstructions = () => {
    const printContent = `
      <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 800px; margin: 0 auto;">
        <div style="text-align: center; border-bottom: 3px solid #001f3f; padding-bottom: 20px; margin-bottom: 30px;">
          <h1 style="color: #001f3f; margin: 0; font-size: 28px;">Newton Institute of Technology</h1>
          <h2 style="color: #666; margin: 5px 0; font-size: 20px;">Mobile Money Payment Reference</h2>
          <p style="color: #888; margin: 0;">Generated on ${new Date().toLocaleDateString()}</p>
        </div>
        
        <div style="background: linear-gradient(135deg, #001f3f, #0f3a6b); color: white; padding: 25px; border-radius: 10px; margin: 20px 0;">
          <h3 style="margin: 0 0 15px 0; font-size: 22px;">For: ${currentDetails.programName}</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <div>
              <p style="margin: 8px 0;"><strong>Paybill Number:</strong><br><span style="font-family: monospace; font-size: 24px;">${currentDetails.paybill}</span></p>
              <p style="margin: 8px 0;"><strong>Bank:</strong><br>${currentDetails.bank}</p>
            </div>
            <div>
              <p style="margin: 8px 0;"><strong>Account Number:</strong><br><span style="font-family: monospace; font-size: 18px;">${programType === 'hairdressing' ? currentDetails.account : `${currentDetails.account}-[Your Name]`}</span></p>
              <p style="margin: 8px 0;"><strong>Amount:</strong><br>$${parseFloat(amount || 0).toFixed(2)} USD</p>
            </div>
          </div>
        </div>

        <div style="background: #fff3cd; padding: 20px; border-radius: 8px; margin: 25px 0; border-left: 4px solid #ffd700;">
          <h4 style="color: #856404; margin: 0 0 15px 0; font-size: 18px;">📋 Payment Instructions</h4>
          <ol style="color: #856404; margin: 0; padding-left: 20px;">
            <li style="margin: 8px 0;">Open <strong>Safaricom M-Pesa</strong> on your phone</li>
            <li style="margin: 8px 0;">Go to <strong>Lipa Na M-Pesa</strong> → <strong>Pay Bill</strong></li>
            <li style="margin: 8px 0;">Enter Business Number: <strong style="font-family: monospace; font-size: 18px;">${currentDetails.paybill}</strong></li>
            <li style="margin: 8px 0;">Enter Account Number: <strong style="font-family: monospace; font-size: 18px;">${programType === 'hairdressing' ? currentDetails.account : `${currentDetails.account}-YOUR NAME`}</strong></li>
            <li style="margin: 8px 0;">Enter Amount: <strong>$${parseFloat(amount || 0).toFixed(2)}</strong></li>
            <li style="margin: 8px 0;">Enter your <strong>M-Pesa PIN</strong> and confirm</li>
          </ol>
        </div>

        <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 20px 0; font-size: 12px; color: #666;">
          <p style="margin: 0;"><strong>Important:</strong> Keep your M-Pesa confirmation message safe. Your payment will be verified by the institution within 24-48 hours.</p>
        </div>
      </div>
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Mobile Money Instructions - Newton Institute</title>
          <style>
            body { margin: 0; padding: 20px; font-family: Arial, sans-serif; }
            @media print {
              body { margin: 0; }
              @page { margin: 1cm; }
            }
          </style>
        </head>
        <body>${printContent}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  const ConfirmationModal = () => {
    if (!showConfirmationModal) return null;

    return (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
        <div className="bg-white rounded-3xl max-w-md w-full mx-auto animate-scaleIn shadow-2xl border-4 border-[#001f3f]/10">
          <div className="p-6 sm:p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <i className="fas fa-mobile-alt text-white text-2xl sm:text-3xl"></i>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-2">Confirm Payment Details</h3>
              <p className="text-gray-600 text-sm sm:text-base">Please verify your information before submitting</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-4 sm:p-5 mb-6 border-2 border-gray-200">
              <div className="space-y-3 text-sm sm:text-base">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Program:</span>
                  <span className="font-bold text-[#001f3f] text-right">{currentDetails.programName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Amount:</span>
                  <span className="font-bold text-green-600 text-lg">$${parseFloat(amount || 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Mobile Number:</span>
                  <span className="font-semibold">{mobileNumber}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Network:</span>
                  <span className="font-semibold capitalize">{mobileNetwork}</span>
                </div>
                {programType !== 'hairdressing' && (
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">Student Name:</span>
                    <span className="font-semibold">{studentName}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl p-4 mb-6 border-2 border-blue-200">
              <div className="flex items-start gap-3">
                <i className="fas fa-info-circle text-blue-500 text-lg mt-0.5 flex-shrink-0"></i>
                <div className="flex-1 min-w-0">
                  <p className="text-blue-800 text-sm font-medium">What happens next:</p>
                  <p className="text-blue-700 text-xs mt-1">
                    Your payment details will be recorded for institutional verification. 
                    Keep your M-Pesa confirmation message safe.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setShowConfirmationModal(false)}
                disabled={isSubmitting}
                className="flex-1 bg-gray-100 text-gray-700 py-3 sm:py-4 rounded-xl font-bold hover:bg-gray-200 transition-all duration-300 border-2 border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed order-2 sm:order-1"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmPayment}
                disabled={isSubmitting}
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 sm:py-4 rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 order-1 sm:order-2"
              >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Submitting...
                  </>
                ) : (
                  <>
                    <i className="fas fa-check-circle"></i>
                    Submit Details
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const HelpModal = () => {
    if (!showHelpModal) return null;

    return (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
        <div className="bg-white rounded-3xl max-w-md w-full mx-auto animate-scaleIn shadow-2xl border-4 border-[#001f3f]/10">
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-xl flex items-center justify-center flex-shrink-0">
                <i className="fas fa-life-ring text-white text-lg sm:text-xl"></i>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl sm:text-2xl font-bold text-[#001f3f]">Payment Assistance</h3>
                <p className="text-gray-600 text-sm">We're here to help with your payment submission</p>
              </div>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 rounded-2xl p-4 border-2 border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                  <i className="fas fa-envelope text-blue-600 flex-shrink-0"></i>
                  <span className="flex-1 min-w-0">Email Support</span>
                </h4>
                <p className="text-blue-700 text-sm">
                  <strong>Email:</strong> newtoninstituteoftechnology@gmail.com<br/>
                  <strong>Response Time:</strong> 24-48 hours
                </p>
              </div>
              
              <div className="bg-green-50 rounded-2xl p-4 border-2 border-green-200">
                <h4 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                  <i className="fas fa-mobile-alt text-green-600 flex-shrink-0"></i>
                  <span className="flex-1 min-w-0">Common Issues</span>
                </h4>
                <ul className="text-green-700 text-sm space-y-1">
                  <li className="flex items-center gap-2">
                    <i className="fas fa-check text-green-500 text-xs flex-shrink-0"></i>
                    <span className="flex-1 min-w-0">Insufficient M-Pesa balance</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <i className="fas fa-check text-green-500 text-xs flex-shrink-0"></i>
                    <span className="flex-1 min-w-0">Wrong account number format</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <i className="fas fa-check text-green-500 text-xs flex-shrink-0"></i>
                    <span className="flex-1 min-w-0">Transaction timeout</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-amber-50 rounded-2xl p-4 border-2 border-amber-200">
                <h4 className="font-semibold text-amber-800 mb-2 flex items-center gap-2">
                  <i className="fas fa-shield-alt text-amber-600 flex-shrink-0"></i>
                  <span className="flex-1 min-w-0">Verification Process</span>
                </h4>
                <p className="text-amber-700 text-sm">
                  • Institution verifies payments within 24-48 hours<br/>
                  • Keep M-Pesa confirmation message safe<br/>
                  • Receipt will be emailed after verification<br/>
                  • Contact finance for verification issues
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  window.open(`mailto:newtoninstituteoftechnology@gmail.com?subject=Payment Assistance - ${currentDetails.programName}&body=Hello, I need help with my payment submission for ${currentDetails.programName}.%0D%0A%0D%0AStudent Name: ${studentName}%0D%0AMobile Number: ${mobileNumber}%0D%0AProgram: ${currentDetails.programName}%0D%0AAmount: $${amount}%0D%0A%0D%0AIssue Description:`);
                  setShowHelpModal(false);
                }}
                className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <i className="fas fa-paper-plane"></i>
                Send Email
              </button>
              <button
                onClick={() => setShowHelpModal(false)}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 border-2 border-gray-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div id="mobileMoneyForm" className="pb-20 sm:pb-8">
      <div className="space-y-4 sm:space-y-6">
        {/* Header Section with All Programs Button */}
        <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl p-4 sm:p-6 text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#ffd700] rounded-xl flex items-center justify-center flex-shrink-0">
                <i className="fas fa-mobile-alt text-[#001f3f] text-lg sm:text-xl"></i>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-xl font-bold">Mobile Money Payment</h3>
                <p className="text-blue-100 text-xs sm:text-sm">Submit your payment details for verification</p>
              </div>
            </div>
            <button
              onClick={() => setShowAllPrograms(!showAllPrograms)}
              className="bg-[#ffd700] text-[#001f3f] px-3 sm:px-4 py-2 rounded-lg font-semibold hover:bg-[#ffed4e] transition-all duration-300 flex items-center gap-2 text-xs sm:text-sm flex-shrink-0"
            >
              <i className={`fas fa-${showAllPrograms ? 'eye-slash' : 'eye'}`}></i>
              {showAllPrograms ? 'Hide' : 'All Programs'}
            </button>
          </div>

          {/* All Programs Grid */}
          {showAllPrograms && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-4">
              {Object.entries(allProgramDetails).map(([key, program]) => (
                <div key={key} className="bg-white/10 rounded-xl p-3 sm:p-4 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-all duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-base sm:text-lg">{program.icon}</span>
                    <h4 className="font-semibold text-[#ffd700] text-xs sm:text-sm truncate">{program.programName}</h4>
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-white text-xs sm:text-sm font-bold">
                      Paybill: {program.paybill}
                    </p>
                    <p className="font-mono text-white text-xs sm:text-sm font-bold">
                      Account: {program.account}
                    </p>
                    <p className="text-blue-200 text-xs mt-1 truncate">{program.bank}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Current Program Details */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-4 sm:p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white text-base sm:text-lg">{currentDetails.icon}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-[#001f3f] truncate">{currentDetails.programName}</h3>
              <p className="text-gray-600 text-xs sm:text-sm truncate">{currentDetails.description}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <div className="space-y-2 text-center">
              <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 sm:py-4 rounded-xl font-mono text-lg sm:text-xl font-bold">
                {currentDetails.paybill}
              </div>
              <p className="text-xs text-gray-600 font-medium">Paybill Number</p>
            </div>
            
            <div className="space-y-2 text-center">
              <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 sm:py-4 rounded-xl font-mono text-lg sm:text-xl font-bold">
                {programType === 'hairdressing' 
                  ? currentDetails.account 
                  : `${currentDetails.account}-Your Name`}
              </div>
              <p className="text-xs text-gray-600 font-medium">Account Number</p>
            </div>
            
            <div className="space-y-2 text-center">
              <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 sm:py-4 rounded-xl font-semibold text-lg sm:text-xl">
                {currentDetails.bank}
              </div>
              <p className="text-xs text-gray-600 font-medium">Bank</p>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mt-4 sm:mt-6">
            <button
              onClick={() => handleCopyToClipboard(currentDetails.paybill, 'paybill')}
              className="bg-gray-100 text-[#001f3f] py-2 sm:py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2 border-2 border-gray-300 relative text-xs sm:text-sm"
            >
              <i className="fas fa-copy text-xs sm:text-sm"></i>
              Copy Paybill
              {copiedField === 'paybill' && (
                <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs px-1.5 py-0.5 rounded-full animate-bounce">
                  ✓
                </span>
              )}
            </button>
            <button
              onClick={() => handleCopyToClipboard(
                programType === 'hairdressing' 
                  ? currentDetails.account 
                  : `${currentDetails.account}-${studentName || '[Your Name]'}`,
                'account'
              )}
              className="bg-gray-100 text-[#001f3f] py-2 sm:py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2 border-2 border-gray-300 relative text-xs sm:text-sm"
            >
              <i className="fas fa-copy text-xs sm:text-sm"></i>
              Copy Account No.
              {copiedField === 'account' && (
                <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs px-1.5 py-0.5 rounded-full animate-bounce">
                  ✓
                </span>
              )}
            </button>
          </div>

          {programType !== 'hairdressing' && (
            <div className="mt-4 p-3 bg-amber-50 rounded-xl border-2 border-amber-200">
              <p className="text-amber-800 text-xs sm:text-sm text-center font-semibold">
                💡 Important: Replace "Your Name" with your FULL NAME as registered
              </p>
            </div>
          )}
        </div>

        {/* Payment Form */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-4 sm:p-6 shadow-lg">
          <h4 className="text-lg sm:text-xl font-bold text-[#001f3f] mb-4 flex items-center gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-xl flex items-center justify-center flex-shrink-0">
              <i className="fas fa-user-check text-white text-sm sm:text-lg"></i>
            </div>
            <span>Your Details</span>
          </h4>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {programType !== 'hairdressing' && (
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#001f3f] mb-2">
                  Your Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={handleStudentNameChange}
                  className={`w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl input-field focus:outline-none focus:border-[#001f3f] transition-all duration-300 text-[#001f3f] font-medium text-sm sm:text-base ${
                    errors.studentName ? 'border-red-500' : ''
                  }`}
                  placeholder="Enter your full name exactly as registered"
                />
                {errors.studentName && (
                  <p className="text-red-500 text-xs mt-1">{errors.studentName}</p>
                )}
                <p className="text-gray-600 text-xs mt-2">
                  This name will be used in your account number: <strong className="font-mono">{currentDetails.account}-{studentName || 'YourName'}</strong>
                </p>
              </div>
            )}
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#001f3f] mb-2">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={mobileNumber}
                  onChange={handleMobileNumberChange}
                  className={`w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl input-field focus:outline-none focus:border-[#001f3f] transition-all duration-300 text-[#001f3f] font-medium text-sm sm:text-base ${
                    errors.mobileNumber ? 'border-red-500' : ''
                  }`}
                  placeholder="07XX XXX XXX"
                />
                {errors.mobileNumber && (
                  <p className="text-red-500 text-xs mt-1">{errors.mobileNumber}</p>
                )}
              </div>
              
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#001f3f] mb-2">
                  Mobile Network <span className="text-red-500">*</span>
                </label>
                <select
                  value={mobileNetwork}
                  onChange={handleMobileNetworkChange}
                  className={`w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl input-field focus:outline-none focus:border-[#001f3f] transition-all duration-300 text-[#001f3f] font-medium text-sm sm:text-base ${
                    errors.mobileNetwork ? 'border-red-500' : ''
                  }`}
                >
                  <option value="" className="text-gray-400 text-sm">Select your mobile network</option>
                  <option value="safaricom" className="text-sm">Safaricom (M-Pesa)</option>
                  <option value="airtel" className="text-sm">Airtel Money</option>
                  <option value="telkom" className="text-sm">Telkom Kenya (T-Kash)</option>
                </select>
                {errors.mobileNetwork && (
                  <p className="text-red-500 text-xs mt-1">{errors.mobileNetwork}</p>
                )}
              </div>
            </div>
            
            <div className="bg-blue-50 rounded-xl p-3 sm:p-4 border-2 border-blue-200">
              <p className="text-blue-800 text-xs sm:text-sm text-center">
                <strong>Note:</strong> Your payment details will be recorded for institutional verification. Keep your M-Pesa confirmation message safe.
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 sm:py-4 rounded-2xl font-bold text-base sm:text-lg hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2"
            >
              <i className="fas fa-mobile-alt"></i>
              Submit Payment Details
            </button>
          </form>
        </div>

        {/* Instructions & Security */}
        <div className="space-y-3 sm:space-y-4">
          <div className="bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl p-4 sm:p-5 text-[#001f3f] shadow-lg">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 bg-[#001f3f] rounded-full flex items-center justify-center mt-0.5">
                <i className="fas fa-list-ol text-[#ffd700] text-xs sm:text-sm"></i>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-base sm:text-lg mb-2">Payment Steps</h4>
                <ol className="space-y-1 sm:space-y-2 text-xs sm:text-sm list-decimal list-inside">
                  <li>Open <strong>M-Pesa</strong> on your phone</li>
                  <li>Select <strong>Lipa Na M-Pesa → Pay Bill</strong></li>
                  <li>Enter Business No: <strong className="font-mono">{currentDetails.paybill}</strong></li>
                  <li>Enter Account No: <strong className="font-mono">
                    {programType === 'hairdressing' 
                      ? currentDetails.account 
                      : `${currentDetails.account}-YOUR NAME`}
                  </strong></li>
                  <li>Enter Amount: <strong>$${parseFloat(amount || 0).toFixed(2)}</strong></li>
                  <li>Enter your <strong>M-Pesa PIN</strong> and confirm</li>
                </ol>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl p-4 sm:p-5 text-white shadow-lg">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 bg-[#ffd700] rounded-full flex items-center justify-center mt-0.5">
                <i className="fas fa-shield-alt text-[#001f3f] text-xs sm:text-sm"></i>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-base sm:text-lg mb-2">Verification Process</h4>
                <p className="text-blue-100 text-xs sm:text-sm leading-relaxed">
                  Your payment will be verified by the institution within 24-48 hours. 
                  Keep your M-Pesa confirmation message safe. You will receive an email receipt after verification.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-4 sm:p-6 shadow-lg">
          <h4 className="text-base sm:text-lg font-bold text-[#001f3f] mb-4 flex items-center gap-3">
            <i className="fas fa-question-circle text-[#ffd700] text-lg sm:text-xl flex-shrink-0"></i>
            <span>Need Help with Payment?</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => setShowHelpModal(true)}
              className="bg-blue-50 text-blue-800 py-2 sm:py-3 rounded-xl font-semibold hover:bg-blue-100 transition-all duration-300 flex items-center justify-center gap-2 border-2 border-blue-200 text-xs sm:text-sm"
            >
              <i className="fas fa-life-ring"></i>
              Get Assistance
            </button>
            <button
              onClick={handlePrintInstructions}
              className="bg-green-50 text-green-800 py-2 sm:py-3 rounded-xl font-semibold hover:bg-green-100 transition-all duration-300 flex items-center justify-center gap-2 border-2 border-green-200 text-xs sm:text-sm"
            >
              <i className="fas fa-file-pdf"></i>
              Save Instructions
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ConfirmationModal />
      <HelpModal />
    </div>
  );
};

export default MobileMoneyForm;