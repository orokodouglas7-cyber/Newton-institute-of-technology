import { useState } from 'react';

const CardPaymentForm = ({ onPayNow, amount, programType }) => {
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [saveCard, setSaveCard] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [showSecurityInfo, setShowSecurityInfo] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const formatCardNumber = (value) => {
    value = value.replace(/\s+/g, '');
    if (value.length > 0) {
      value = value.match(new RegExp('.{1,4}', 'g')).join(' ');
    }
    return value;
  };

  const formatExpiryDate = (value) => {
    value = value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    return value;
  };

  const handleCardNumberChange = (e) => {
    setCardNumber(formatCardNumber(e.target.value));
  };

  const handleCardExpiryChange = (e) => {
    setCardExpiry(formatExpiryDate(e.target.value));
  };

  const handleCardCvvChange = (e) => {
    setCardCvv(e.target.value);
  };

  const handleCardNameChange = (e) => {
    setCardName(e.target.value);
  };

  const handleSaveCardChange = () => {
    setSaveCard(!saveCard);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }
    
    if (!cardNumber || !validateCardNumber(cardNumber.replace(/\s+/g, ''))) {
      newErrors.cardNumber = 'Please enter a valid card number';
    }
    
    if (!cardExpiry || !validateExpiryDate(cardExpiry)) {
      newErrors.cardExpiry = 'Please enter a valid expiry date (MM/YY)';
    }
    
    if (!cardCvv || !validateCVV(cardCvv)) {
      newErrors.cardCvv = 'Please enter a valid CVV (3-4 digits)';
    }
    
    if (!cardName.trim()) {
      newErrors.cardName = 'Please enter the name on card';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateCardNumber = (number) => {
    let sum = 0;
    let shouldDouble = false;
    
    for (let i = number.length - 1; i >= 0; i--) {
      let digit = parseInt(number.charAt(i), 10);
      
      if (shouldDouble) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }
      
      sum += digit;
      shouldDouble = !shouldDouble;
    }
    
    return (sum % 10) === 0 && number.length >= 13 && number.length <= 19;
  };

  const validateExpiryDate = (expiry) => {
    const parts = expiry.split('/');
    if (parts.length !== 2) return false;
    
    const month = parseInt(parts[0], 10);
    const year = parseInt(parts[1], 10);
    
    if (isNaN(month)) return false;
    if (month < 1 || month > 12) return false;
    
    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;
    
    if (year < currentYear) return false;
    if (year === currentYear && month < currentMonth) return false;
    
    return true;
  };

  const validateCVV = (cvv) => {
    return /^\d{3,4}$/.test(cvv);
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
      onPayNow();
    }, 3000);
  };

  const getCardType = (number) => {
    const cleaned = number.replace(/\s+/g, '');
    if (/^4/.test(cleaned)) return 'visa';
    if (/^5[1-5]/.test(cleaned)) return 'mastercard';
    if (/^3[47]/.test(cleaned)) return 'amex';
    if (/^6(?:011|5)/.test(cleaned)) return 'discover';
    return 'unknown';
  };

  const ConfirmationModal = () => {
    if (!showConfirmationModal) return null;

    const cardType = getCardType(cardNumber);

    return (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
        <div className="bg-white rounded-3xl max-w-md w-full mx-auto animate-scaleIn shadow-2xl border-4 border-[#001f3f]/10">
          <div className="p-6 sm:p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <i className="fas fa-credit-card text-white text-2xl sm:text-3xl"></i>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#001f3f] mb-2">Confirm Card Payment</h3>
              <p className="text-gray-600 text-sm sm:text-base">Please verify your payment details</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-4 sm:p-5 mb-6 border-2 border-gray-200">
              <div className="space-y-3 text-sm sm:text-base">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Amount:</span>
                  <span className="font-bold text-green-600 text-lg">${parseFloat(amount || 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Card Type:</span>
                  <span className="font-semibold capitalize flex items-center gap-2">
                    <i className={`fab fa-cc-${cardType} text-gray-600`}></i>
                    {cardType}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Card Number:</span>
                  <span className="font-mono font-semibold">
                    **** {cardNumber.slice(-4)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Expiry:</span>
                  <span className="font-semibold">{cardExpiry}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Name:</span>
                  <span className="font-semibold">{cardName}</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl p-4 mb-6 border-2 border-blue-200">
              <div className="flex items-start gap-3">
                <i className="fas fa-shield-alt text-blue-500 text-lg mt-0.5 flex-shrink-0"></i>
                <div className="flex-1 min-w-0">
                  <p className="text-blue-800 text-sm font-medium">Secure Payment</p>
                  <p className="text-blue-700 text-xs mt-1">
                    Your payment is protected with 256-bit SSL encryption and PCI DSS compliance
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
                    Processing...
                  </>
                ) : (
                  <>
                    <i className="fas fa-lock"></i>
                    Confirm Payment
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
                <h3 className="text-xl sm:text-2xl font-bold text-[#001f3f]">Card Payment Help</h3>
                <p className="text-gray-600 text-sm">Secure payment assistance</p>
              </div>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 rounded-2xl p-4 border-2 border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                  <i className="fas fa-envelope text-blue-600 flex-shrink-0"></i>
                  <span className="flex-1 min-w-0">Support Contact</span>
                </h4>
                <p className="text-blue-700 text-sm">
                  <strong>Email:</strong> newtoninstituteoftechnology@gmail.com<br/>
                  <strong>Response Time:</strong> 24-48 hours
                </p>
              </div>
              
              <div className="bg-green-50 rounded-2xl p-4 border-2 border-green-200">
                <h4 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                  <i className="fas fa-credit-card text-green-600 flex-shrink-0"></i>
                  <span className="flex-1 min-w-0">Accepted Cards</span>
                </h4>
                <ul className="text-green-700 text-sm space-y-1">
                  <li className="flex items-center gap-2">
                    <i className="fab fa-cc-visa text-green-500 text-sm flex-shrink-0"></i>
                    <span className="flex-1 min-w-0">Visa (Credit & Debit)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <i className="fab fa-cc-mastercard text-green-500 text-sm flex-shrink-0"></i>
                    <span className="flex-1 min-w-0">Mastercard</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <i className="fab fa-cc-amex text-green-500 text-sm flex-shrink-0"></i>
                    <span className="flex-1 min-w-0">American Express</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <i className="fab fa-cc-discover text-green-500 text-sm flex-shrink-0"></i>
                    <span className="flex-1 min-w-0">Discover</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-amber-50 rounded-2xl p-4 border-2 border-amber-200">
                <h4 className="font-semibold text-amber-800 mb-2 flex items-center gap-2">
                  <i className="fas fa-shield-alt text-amber-600 flex-shrink-0"></i>
                  <span className="flex-1 min-w-0">Security Features</span>
                </h4>
                <p className="text-amber-700 text-sm">
                  • 256-bit SSL encryption<br/>
                  • PCI DSS compliant<br/>
                  • No card data stored on our servers<br/>
                  • Real-time fraud monitoring
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  window.open(`mailto:newtoninstituteoftechnology@gmail.com?subject=Card Payment Assistance - ${programType}&body=Hello, I need help with my card payment.%0D%0A%0D%0AProgram: ${programType}%0D%0AAmount: $${amount}%0D%0A%0D%0AIssue Description:`);
                  setShowHelpModal(false);
                }}
                className="flex-1 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 rounded-xl font-semibold hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <i className="fas fa-paper-plane"></i>
                Email Support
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

  const cardType = getCardType(cardNumber);

  return (
    <div id="cardPaymentForm" className="pb-20 sm:pb-8">
      <div className="space-y-4 sm:space-y-6">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl p-4 sm:p-6 text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#ffd700] rounded-xl flex items-center justify-center flex-shrink-0">
                <i className="fas fa-credit-card text-[#001f3f] text-lg sm:text-xl"></i>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-xl font-bold">Secure Card Payment</h3>
                <p className="text-blue-100 text-xs sm:text-sm">256-bit SSL encrypted • PCI DSS compliant</p>
              </div>
            </div>
            <button
              onClick={() => setShowSecurityInfo(!showSecurityInfo)}
              className="bg-[#ffd700] text-[#001f3f] px-3 sm:px-4 py-2 rounded-lg font-semibold hover:bg-[#ffed4e] transition-all duration-300 flex items-center gap-2 text-xs sm:text-sm flex-shrink-0"
            >
              <i className="fas fa-shield-alt"></i>
              Security Info
            </button>
          </div>

          {showSecurityInfo && (
            <div className="bg-white/10 rounded-xl p-4 mt-4 backdrop-blur-sm border border-white/20">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-3">
                  <i className="fas fa-lock text-[#ffd700] text-lg flex-shrink-0"></i>
                  <div>
                    <p className="font-semibold text-[#ffd700]">256-bit Encryption</p>
                    <p className="text-blue-100 text-xs">Bank-level security</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <i className="fas fa-shield-check text-[#ffd700] text-lg flex-shrink-0"></i>
                  <div>
                    <p className="font-semibold text-[#ffd700]">PCI DSS Compliant</p>
                    <p className="text-blue-100 text-xs">Industry standard</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <i className="fas fa-eye-slash text-[#ffd700] text-lg flex-shrink-0"></i>
                  <div>
                    <p className="font-semibold text-[#ffd700]">Data Protected</p>
                    <p className="text-blue-100 text-xs">No card storage</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <i className="fas fa-bolt text-[#ffd700] text-lg flex-shrink-0"></i>
                  <div>
                    <p className="font-semibold text-[#ffd700]">Instant Processing</p>
                    <p className="text-blue-100 text-xs">Real-time verification</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Payment Form */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-4 sm:p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-lg sm:text-xl font-bold text-[#001f3f] flex items-center gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-xl flex items-center justify-center flex-shrink-0">
                <i className="fas fa-credit-card text-white text-sm sm:text-lg"></i>
              </div>
              <span>Card Information</span>
            </h4>
            {cardType !== 'unknown' && (
              <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg">
                <i className={`fab fa-cc-${cardType} text-gray-600 text-lg`}></i>
                <span className="text-sm font-semibold text-gray-700 capitalize">{cardType}</span>
              </div>
            )}
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-[#001f3f] mb-2">
                Card Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={cardNumber}
                onChange={handleCardNumberChange}
                className={`w-full px-3 sm:px-4 py-3 border-2 border-gray-200 rounded-xl input-field focus:outline-none focus:border-[#001f3f] transition-all duration-300 text-[#001f3f] font-medium text-sm sm:text-base ${
                  errors.cardNumber ? 'border-red-500' : ''
                }`}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
              />
              {errors.cardNumber && (
                <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>
              )}
            </div>
            
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#001f3f] mb-2">
                  Expiry Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={cardExpiry}
                  onChange={handleCardExpiryChange}
                  className={`w-full px-3 sm:px-4 py-3 border-2 border-gray-200 rounded-xl input-field focus:outline-none focus:border-[#001f3f] transition-all duration-300 text-[#001f3f] font-medium text-sm sm:text-base ${
                    errors.cardExpiry ? 'border-red-500' : ''
                  }`}
                  placeholder="MM/YY"
                  maxLength="5"
                />
                {errors.cardExpiry && (
                  <p className="text-red-500 text-xs mt-1">{errors.cardExpiry}</p>
                )}
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#001f3f] mb-2">
                  CVV <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={cardCvv}
                  onChange={handleCardCvvChange}
                  className={`w-full px-3 sm:px-4 py-3 border-2 border-gray-200 rounded-xl input-field focus:outline-none focus:border-[#001f3f] transition-all duration-300 text-[#001f3f] font-medium text-sm sm:text-base ${
                    errors.cardCvv ? 'border-red-500' : ''
                  }`}
                  placeholder="123"
                  maxLength="4"
                />
                {errors.cardCvv && (
                  <p className="text-red-500 text-xs mt-1">{errors.cardCvv}</p>
                )}
              </div>
            </div>
            
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-[#001f3f] mb-2">
                Name on Card <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={cardName}
                onChange={handleCardNameChange}
                className={`w-full px-3 sm:px-4 py-3 border-2 border-gray-200 rounded-xl input-field focus:outline-none focus:border-[#001f3f] transition-all duration-300 text-[#001f3f] font-medium text-sm sm:text-base ${
                  errors.cardName ? 'border-red-500' : ''
                }`}
                placeholder="Cardholder Name"
              />
              {errors.cardName && (
                <p className="text-red-500 text-xs mt-1">{errors.cardName}</p>
              )}
            </div>

            {/* Accepted Cards */}
            <div className="flex justify-center gap-4 sm:gap-6 py-4">
              <i className="fab fa-cc-visa text-2xl sm:text-3xl text-gray-600 hover:scale-110 transition-transform"></i>
              <i className="fab fa-cc-mastercard text-2xl sm:text-3xl text-gray-600 hover:scale-110 transition-transform"></i>
              <i className="fab fa-cc-amex text-2xl sm:text-3xl text-gray-600 hover:scale-110 transition-transform"></i>
              <i className="fab fa-cc-discover text-2xl sm:text-3xl text-gray-600 hover:scale-110 transition-transform"></i>
            </div>
            
            <div className="flex items-center p-3 bg-gray-50 rounded-xl border-2 border-gray-200">
              <input
                type="checkbox"
                id="saveCard"
                checked={saveCard}
                onChange={handleSaveCardChange}
                className="w-4 h-4 sm:w-5 sm:h-5 text-[#001f3f] border-2 border-gray-300 rounded focus:ring-[#001f3f] focus:ring-2"
              />
              <label htmlFor="saveCard" className="ml-3 block text-xs sm:text-sm text-gray-700 font-medium">
                Save card for future payments (Securely encrypted)
              </label>
            </div>
            
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white py-3 sm:py-4 rounded-2xl font-bold text-base sm:text-lg hover:from-[#0f3a6b] hover:to-[#001f3f] transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2"
            >
              <i className="fas fa-lock"></i>
              Pay ${parseFloat(amount || 0).toFixed(2)} Securely
            </button>
          </form>
        </div>

        {/* Security & Help Sections */}
        <div className="space-y-3 sm:space-y-4">
          <div className="bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl p-4 sm:p-5 text-[#001f3f] shadow-lg">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 bg-[#001f3f] rounded-full flex items-center justify-center mt-0.5">
                <i className="fas fa-shield-alt text-[#ffd700] text-xs sm:text-sm"></i>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-base sm:text-lg mb-2">Your Security is Our Priority</h4>
                <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#001f3f] mt-0.5 flex-shrink-0">•</span>
                    <span className="flex-1 min-w-0"><strong>256-bit SSL Encryption</strong> - Bank-level security for all transactions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#001f3f] mt-0.5 flex-shrink-0">•</span>
                    <span className="flex-1 min-w-0"><strong>PCI DSS Compliant</strong> - Meets payment card industry standards</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#001f3f] mt-0.5 flex-shrink-0">•</span>
                    <span className="flex-1 min-w-0"><strong>No Card Storage</strong> - We don't store your card details</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#001f3f] mt-0.5 flex-shrink-0">•</span>
                    <span className="flex-1 min-w-0"><strong>Real-time Monitoring</strong> - Advanced fraud detection</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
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
                onClick={() => setShowSecurityInfo(true)}
                className="bg-green-50 text-green-800 py-2 sm:py-3 rounded-xl font-semibold hover:bg-green-100 transition-all duration-300 flex items-center justify-center gap-2 border-2 border-green-200 text-xs sm:text-sm"
              >
                <i className="fas fa-shield-alt"></i>
                Security Info
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ConfirmationModal />
      <HelpModal />
    </div>
  );
};

export default CardPaymentForm;