import { useState } from 'react';

const BankTransferForm = ({ onBankTransferClick, amount, programType }) => {
  const [transferDate, setTransferDate] = useState('');
  const [transactionRef, setTransactionRef] = useState('');
  const [studentId, setStudentId] = useState('');
  const [showAllAccounts, setShowAllAccounts] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [copiedField, setCopiedField] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getAccountDetails = () => {
    switch(programType) {
      case 'ict':
        return {
          accountNumber: '4091905296002',
          programName: 'ICT & Music Programs',
          color: 'blue',
          icon: '💻',
          description: 'For international students - ICT & Music Programs'
        };
      case 'driving':
        return {
          accountNumber: '4091905296003', 
          programName: 'Driving & Plant Operator',
          color: 'gold',
          icon: '🚜',
          description: 'For international students - Driving & Plant Operator'
        };
      case 'hairdressing':
        return {
          accountNumber: '4091905296002',
          programName: 'Hair Dressing & Beauty Therapy',
          color: 'purple',
          icon: '💇',
          description: 'For international students - Hair Dressing & Beauty Therapy'
        };
      default:
        return {
          accountNumber: '4091905296002',
          programName: 'Your Program',
          color: 'blue',
          icon: '🎓',
          description: 'Select your program to see specific account details'
        };
    }
  };

  const accountDetails = getAccountDetails();

  const allProgramDetails = {
    ict: {
      accountNumber: '4091905296002',
      programName: 'ICT & Music Programs',
      icon: '💻',
      description: 'For international students'
    },
    driving: {
      accountNumber: '4091905296003',
      programName: 'Driving & Plant Operator', 
      icon: '🚜',
      description: 'For international students'
    },
    hairdressing: {
      accountNumber: '4091905296002',
      programName: 'Hair Dressing & Beauty Therapy',
      icon: '💇',
      description: 'For international students'
    }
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
    if (!transferDate) {
      alert('Please select the transfer date');
      return false;
    }
    if (!transactionRef) {
      alert('Please enter the bank transaction reference number');
      return false;
    }
    if (!studentId) {
      alert('Please enter your student ID');
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setShowConfirmationModal(true);
    }
  };

  const handleConfirmTransfer = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowConfirmationModal(false);
      onBankTransferClick();
    }, 2000);
  };

  const handlePrintInstructions = () => {
    const printContent = `
      <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 800px; margin: 0 auto;">
        <div style="text-align: center; border-bottom: 3px solid #001f3f; padding-bottom: 20px; margin-bottom: 30px;">
          <h1 style="color: #001f3f; margin: 0; font-size: 28px;">Newton Institute of Technology</h1>
          <h2 style="color: #666; margin: 5px 0; font-size: 20px;">International Bank Transfer Reference</h2>
          <p style="color: #888; margin: 0;">Generated on ${new Date().toLocaleDateString()}</p>
        </div>
        
        <div style="background: linear-gradient(135deg, #001f3f, #0f3a6b); color: white; padding: 25px; border-radius: 10px; margin: 20px 0;">
          <h3 style="margin: 0 0 15px 0; font-size: 22px;">For: ${accountDetails.programName}</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <div>
              <p style="margin: 8px 0;"><strong>Bank Name:</strong><br>Kingdom Bank</p>
              <p style="margin: 8px 0;"><strong>Account Name:</strong><br>Newton Institute of Technology</p>
              <p style="margin: 8px 0;"><strong>Branch:</strong><br>Kisii</p>
            </div>
            <div>
              <p style="margin: 8px 0;"><strong>Account Number:</strong><br><span style="font-family: monospace; font-size: 18px;">${accountDetails.accountNumber}</span></p>
              <p style="margin: 8px 0;"><strong>Branch Code:</strong><br><span style="font-family: monospace; font-size: 18px;">409</span></p>
              <p style="margin: 8px 0;"><strong>SWIFT Code:</strong><br><span style="font-family: monospace; font-size: 18px;">CIFIKENA</span></p>
            </div>
          </div>
          <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid rgba(255,255,255,0.3);">
            <p style="margin: 8px 0;"><strong>Amount:</strong> $${parseFloat(amount || 0).toFixed(2)} USD</p>
          </div>
        </div>

        <div style="background: #fff3cd; padding: 20px; border-radius: 8px; margin: 25px 0; border-left: 4px solid #ffd700;">
          <h4 style="color: #856404; margin: 0 0 15px 0; font-size: 18px;">📋 Important Instructions</h4>
          <ul style="color: #856404; margin: 0; padding-left: 20px;">
            <li style="margin: 8px 0;">Include your <strong>Student ID</strong> in the transfer reference</li>
            <li style="margin: 8px 0;">Use the correct account number for your program</li>
            <li style="margin: 8px 0;">Your payment will be verified within 3-5 business days</li>
            <li style="margin: 8px 0;">Keep this document and bank receipt for your records</li>
            <li style="margin: 8px 0;">You will receive an email receipt after verification</li>
          </ul>
        </div>

        <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 20px 0; font-size: 12px; color: #666;">
          <p style="margin: 0;"><strong>Important:</strong> This account is for international students only. Your payment will be verified by the institution.</p>
        </div>
      </div>
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>International Bank Transfer - Newton Institute</title>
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
                <i className="fas fa-check-circle text-white text-2xl sm:text-3xl"></i>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-2">Confirm Transfer Details</h3>
              <p className="text-gray-600 text-sm sm:text-base">Please verify your information before submitting</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-4 sm:p-5 mb-6 border-2 border-gray-200">
              <div className="space-y-3 text-sm sm:text-base">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Program:</span>
                  <span className="font-bold text-[#001f3f] text-right">{accountDetails.programName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Amount:</span>
                  <span className="font-bold text-green-600 text-lg">$${parseFloat(amount || 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Transfer Date:</span>
                  <span className="font-semibold">{transferDate}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Transaction Ref:</span>
                  <span className="font-mono font-semibold text-xs sm:text-sm">{transactionRef}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Student ID:</span>
                  <span className="font-semibold">{studentId}</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl p-4 mb-6 border-2 border-blue-200">
              <div className="flex items-start gap-3">
                <i className="fas fa-info-circle text-blue-500 text-lg mt-0.5 flex-shrink-0"></i>
                <div className="flex-1 min-w-0">
                  <p className="text-blue-800 text-sm font-medium">What happens next:</p>
                  <p className="text-blue-700 text-xs mt-1">
                    Your international transfer details will be recorded for institutional verification. 
                    Keep your bank receipt safe. You will receive an email receipt after verification.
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
                onClick={handleConfirmTransfer}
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
                <h3 className="text-xl sm:text-2xl font-bold text-[#001f3f]">International Transfer Assistance</h3>
                <p className="text-gray-600 text-sm">We're here to help with your international payment</p>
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
                  <i className="fas fa-list-check text-green-600 flex-shrink-0"></i>
                  <span className="flex-1 min-w-0">Required Information</span>
                </h4>
                <ul className="text-green-700 text-sm space-y-1">
                  <li className="flex items-center gap-2">
                    <i className="fas fa-check text-green-500 text-xs flex-shrink-0"></i>
                    <span className="flex-1 min-w-0">Your full name and student ID</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <i className="fas fa-check text-green-500 text-xs flex-shrink-0"></i>
                    <span className="flex-1 min-w-0">Program name and transfer amount</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <i className="fas fa-check text-green-500 text-xs flex-shrink-0"></i>
                    <span className="flex-1 min-w-0">Bank transaction details</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-amber-50 rounded-2xl p-4 border-2 border-amber-200">
                <h4 className="font-semibold text-amber-800 mb-2 flex items-center gap-2">
                  <i className="fas fa-globe text-amber-600 flex-shrink-0"></i>
                  <span className="flex-1 min-w-0">International Transfer Tips</span>
                </h4>
                <p className="text-amber-700 text-sm">
                  • Use correct SWIFT code: <strong>CIFIKENA</strong><br/>
                  • Include branch code: <strong>409</strong><br/>
                  • Allow 3-5 business days for processing<br/>
                  • Keep bank receipt for verification
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  window.open(`mailto:newtoninstituteoftechnology@gmail.com?subject=International Transfer Assistance - ${accountDetails.programName}&body=Hello, I need help with my international bank transfer for ${accountDetails.programName}.%0D%0A%0D%0AStudent Name: %0D%0AStudent ID: %0D%0AProgram: ${accountDetails.programName}%0D%0ATransfer Amount: $${amount}%0D%0A%0D%0AIssue Description:`);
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
    <div id="bankTransferForm" className="pb-20 sm:pb-8">
      <div className="space-y-4 sm:space-y-6">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl p-4 sm:p-6 text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#ffd700] rounded-xl flex items-center justify-center flex-shrink-0">
                <i className="fas fa-globe text-[#001f3f] text-lg sm:text-xl"></i>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-xl font-bold">International Bank Transfer</h3>
                <p className="text-blue-100 text-xs sm:text-sm">SWIFT transfer for international students</p>
              </div>
            </div>
            <button
              onClick={() => setShowAllAccounts(!showAllAccounts)}
              className="bg-[#ffd700] text-[#001f3f] px-3 sm:px-4 py-2 rounded-lg font-semibold hover:bg-[#ffed4e] transition-all duration-300 flex items-center gap-2 text-xs sm:text-sm flex-shrink-0"
            >
              <i className={`fas fa-${showAllAccounts ? 'eye-slash' : 'eye'}`}></i>
              {showAllAccounts ? 'Hide' : 'All Programs'}
            </button>
          </div>

          {showAllAccounts && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-4">
              {Object.entries(allProgramDetails).map(([key, program]) => (
                <div key={key} className="bg-white/10 rounded-xl p-3 sm:p-4 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-all duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-base sm:text-lg">{program.icon}</span>
                    <h4 className="font-semibold text-[#ffd700] text-xs sm:text-sm truncate">{program.programName}</h4>
                  </div>
                  <p className="font-mono text-white text-xs sm:text-sm font-bold truncate">{program.accountNumber}</p>
                  <p className="text-blue-200 text-xs mt-1 truncate">${program.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Program Specific Account */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-4 sm:p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white text-base sm:text-lg">{accountDetails.icon}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-[#001f3f] truncate">{accountDetails.programName}</h3>
              <p className="text-gray-600 text-xs sm:text-sm truncate">{accountDetails.description}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {[
              { label: 'Bank Name', value: 'Kingdom Bank', mono: false },
              { label: 'Account Name', value: 'Newton Institute of Technology', mono: false },
              { label: 'Account Number', value: accountDetails.accountNumber, mono: true },
              { label: 'SWIFT Code', value: 'CIFIKENA', mono: true },
              { label: 'Branch', value: 'Kisii', mono: false },
              { label: 'Branch Code', value: '409', mono: true }
            ].map((item, index) => (
              <div key={index} className="space-y-1">
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide truncate">{item.label}</p>
                <p className={`font-semibold text-[#001f3f] text-sm sm:text-lg truncate ${item.mono ? 'font-mono' : ''}`}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Quick Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mt-4 sm:mt-6">
            <button
              onClick={() => handleCopyToClipboard(accountDetails.accountNumber, 'account')}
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
            <button
              onClick={() => handleCopyToClipboard('CIFIKENA', 'swift')}
              className="bg-gray-100 text-[#001f3f] py-2 sm:py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2 border-2 border-gray-300 relative text-xs sm:text-sm"
            >
              <i className="fas fa-copy text-xs sm:text-sm"></i>
              Copy SWIFT
              {copiedField === 'swift' && (
                <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs px-1.5 py-0.5 rounded-full animate-bounce">
                  ✓
                </span>
              )}
            </button>
            <button
              onClick={() => handleCopyToClipboard('409', 'branch')}
              className="bg-gray-100 text-[#001f3f] py-2 sm:py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2 border-2 border-gray-300 relative text-xs sm:text-sm"
            >
              <i className="fas fa-copy text-xs sm:text-sm"></i>
              Copy Branch Code
              {copiedField === 'branch' && (
                <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs px-1.5 py-0.5 rounded-full animate-bounce">
                  ✓
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Transfer Details Form */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-4 sm:p-6 shadow-lg">
          <h4 className="text-lg sm:text-xl font-bold text-[#001f3f] mb-4 flex items-center gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-xl flex items-center justify-center flex-shrink-0">
              <i className="fas fa-receipt text-white text-sm sm:text-lg"></i>
            </div>
            <span>Transfer Details</span>
          </h4>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#001f3f] mb-2">
                  Transfer Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={transferDate}
                  onChange={(e) => setTransferDate(e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl input-field focus:outline-none focus:border-[#001f3f] transition-all duration-300 text-[#001f3f] font-medium text-sm sm:text-base"
                  required
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#001f3f] mb-2">
                  Transaction Ref <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={transactionRef}
                  onChange={(e) => setTransactionRef(e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl input-field focus:outline-none focus:border-[#001f3f] transition-all duration-300 text-[#001f3f] font-medium text-sm sm:text-base"
                  placeholder="Bank reference number"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-[#001f3f] mb-2">
                Your Student ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl input-field focus:outline-none focus:border-[#001f3f] transition-all duration-300 text-[#001f3f] font-medium text-sm sm:text-base"
                placeholder="Enter your student ID"
                required
              />
            </div>
            
            <div className="bg-blue-50 rounded-xl p-3 sm:p-4 border-2 border-blue-200">
              <p className="text-blue-800 text-xs sm:text-sm text-center">
                <strong>Note:</strong> Your international transfer details will be recorded for institutional verification. Keep your bank receipt safe.
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 sm:py-4 rounded-2xl font-bold text-base sm:text-lg hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2"
            >
              <i className="fas fa-paper-plane"></i>
              Submit Transfer Details
            </button>
          </form>
        </div>

        {/* Important Instructions */}
        <div className="space-y-3 sm:space-y-4">
          <div className="bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl p-4 sm:p-5 text-[#001f3f] shadow-lg">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 bg-[#001f3f] rounded-full flex items-center justify-center mt-0.5">
                <i className="fas fa-info-circle text-[#ffd700] text-xs sm:text-sm"></i>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-base sm:text-lg mb-2">International Transfer Guide</h4>
                <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#001f3f] mt-0.5 flex-shrink-0">•</span>
                    <span className="flex-1 min-w-0">Include your <strong>Student ID</strong> as payment reference</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#001f3f] mt-0.5 flex-shrink-0">•</span>
                    <span className="flex-1 min-w-0">Use SWIFT code: <strong>CIFIKENA</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#001f3f] mt-0.5 flex-shrink-0">•</span>
                    <span className="flex-1 min-w-0">Include branch code: <strong>409</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#001f3f] mt-0.5 flex-shrink-0">•</span>
                    <span className="flex-1 min-w-0">Payment verified within 3-5 business days</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl p-4 sm:p-5 text-white shadow-lg">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 bg-[#ffd700] rounded-full flex items-center justify-center mt-0.5">
                <i className="fas fa-shield-alt text-[#001f3f] text-xs sm:text-sm"></i>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-base sm:text-lg mb-2">For International Students</h4>
                <p className="text-blue-100 text-xs sm:text-sm leading-relaxed">
                  This SWIFT transfer method is specifically for international students. 
                  Your payment details are securely recorded for institutional verification.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Help Section */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-4 sm:p-6 shadow-lg">
          <h4 className="text-base sm:text-lg font-bold text-[#001f3f] mb-4 flex items-center gap-3">
            <i className="fas fa-question-circle text-[#ffd700] text-lg sm:text-xl flex-shrink-0"></i>
            <span>Need Help with International Transfer?</span>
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
              Save as PDF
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

export default BankTransferForm;