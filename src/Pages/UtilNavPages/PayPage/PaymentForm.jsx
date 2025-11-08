import { useState } from 'react';
import PaymentMethod from './PaymentMethod';
import CardPaymentForm from './CardPaymentForm';
import PayPalPaymentForm from './PayPalPaymentForm';
import BankTransferForm from './BankTransferForm';
import MobileMoneyForm from './MobileMoneyForm';
import ProcessingModal from './ProcessingModal';
import SuccessModal from './SuccessModal';
import PayPalModal from './PayPalModal';
import './PaymentForm.css';

const PaymentForm = () => {
  const [selectedMethod, setSelectedMethod] = useState('bank');
  const [amount, setAmount] = useState('');
  const [programType, setProgramType] = useState('');
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [showProcessingModal, setShowProcessingModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showPaypalModal, setShowPaypalModal] = useState(false);
  const [progress, setProgress] = useState(30);

  const paymentMethods = [
    { id: 'bank', name: 'Bank Transfer', icon: 'fa-university', color: 'gold' },
    { id: 'mobile', name: 'Mobile Money', icon: 'fa-mobile-alt', color: 'blue' }
  ];

  const programTypes = [
    { id: 'ict', name: 'ICT & Music Programs' },
    { id: 'driving', name: 'Driving & Plant Operator' },
    { id: 'hairdressing', name: 'Hair Dressing & Beauty Therapy' }
  ];

  const handleMethodChange = (method) => {
    setSelectedMethod(method);
  };

  const handleProgramChange = (e) => {
    setProgramType(e.target.value);
  };

  const handleAmountChange = (e) => {
    setAmount(e.target.value);
  };

  const handlePayNow = () => {
    if (!validateForm()) return;
    setShowProcessingModal(true);
    simulatePaymentProcessing();
  };

  const handlePaypalClick = () => {
    if (!validateForm()) return;
    setShowPaypalModal(true);
  };

  const handleBankTransferClick = () => {
    if (!validateForm()) return;
    setShowProcessingModal(true);
    simulatePaymentProcessing();
  };

  const handleMobileMoneyClick = () => {
    if (!validateForm()) return;
    setShowProcessingModal(true);
    simulatePaymentProcessing();
  };

  const validateForm = () => {
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
      alert('Please enter a valid payment amount');
      return false;
    }
    if (!programType) {
      alert('Please select your program type');
      return false;
    }
    return true;
  };

  const simulatePaymentProcessing = () => {
    let currentProgress = 30;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 10) + 5;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setShowProcessingModal(false);
          setShowSuccessModal(true);
        }, 500);
      }
      setProgress(currentProgress);
    }, 300);
  };

  const closePaypalModal = () => {
    setShowPaypalModal(false);
  };

  const confirmPaypalPayment = () => {
    setShowPaypalModal(false);
    setShowProcessingModal(true);
    simulatePaymentProcessing();
  };

  const closeSuccessModal = () => {
    setShowSuccessModal(false);
  };

  const convertAmount = (amount, fromCurrency, toCurrency) => {
    const exchangeRate = 150; // 1 USD = 150 KES
    if (fromCurrency === toCurrency) return amount;
    
    if (fromCurrency === 'USD' && toCurrency === 'KES') {
      return (parseFloat(amount) * exchangeRate).toFixed(2);
    } else {
      return (parseFloat(amount) / exchangeRate).toFixed(2);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 py-8 px-4 sm:px-6 lg:px-8 pb-24 sm:pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl mb-4 sm:mb-6 shadow-lg">
            <span className="text-2xl sm:text-3xl">💳</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#001f3f] mb-3 sm:mb-4">
            Fee Payment Portal
          </h1>
          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] mx-auto mb-4 sm:mb-6 rounded-full"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Secure and transparent fee payment options for all Newton Institute of Technology students. 
            Choose your program and preferred payment method below.
          </p>
        </div>

        {/* Security Notice */}
        <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl p-6 mb-8 text-white shadow-xl">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-[#ffd700] rounded-xl flex items-center justify-center">
              <i className="fas fa-shield-alt text-[#001f3f] text-xl"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold mb-2">Secure Payment Assurance</h3>
              <p className="text-blue-100 text-sm leading-relaxed">
                All payments are processed through secure banking channels with 256-bit SSL encryption. 
                Never share your CVV or PIN with anyone. Newton Institute will never ask for your 
                sensitive banking details via email or phone.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Program Selection */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 mb-6">
              <label className="block text-lg font-bold text-[#001f3f] mb-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-xl flex items-center justify-center">
                  <i className="fas fa-graduation-cap text-white text-sm"></i>
                </div>
                Select Your Program
              </label>
              <select
                value={programType}
                onChange={handleProgramChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl input-field focus:outline-none focus:border-[#001f3f] transition-all duration-300 text-[#001f3f] font-medium"
                required
              >
                <option value="" className="text-gray-400">Choose your program type</option>
                {programTypes.map(program => (
                  <option key={program.id} value={program.id} className="text-[#001f3f]">
                    {program.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Amount Input with Currency Selection */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <label className="block text-lg font-bold text-[#001f3f] flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-xl flex items-center justify-center">
                    <i className="fas fa-dollar-sign text-[#001f3f] text-sm"></i>
                  </div>
                  Payment Amount
                </label>
                
                {/* Currency Selector */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedCurrency('USD')}
                    className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
                      selectedCurrency === 'USD'
                        ? 'bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300'
                    }`}
                  >
                    USD
                  </button>
                  <button
                    onClick={() => setSelectedCurrency('KES')}
                    className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
                      selectedCurrency === 'KES'
                        ? 'bg-gradient-to-r from-green-600 to-emerald-700 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300'
                    }`}
                  >
                    KES
                  </button>
                </div>
              </div>

              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-500 text-lg">
                  {selectedCurrency === 'USD' ? '$' : 'KSh'}
                </span>
                <input
                  type="number"
                  value={amount}
                  onChange={handleAmountChange}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl input-field focus:outline-none focus:border-[#001f3f] transition-all duration-300 text-lg font-semibold text-[#001f3f]"
                  placeholder="0.00"
                  min="1"
                  step="0.01"
                  required
                />
              </div>
              
              {/* Currency Conversion Display */}
              {amount && (
                <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-blue-800 font-medium">
                      {selectedCurrency === 'USD' ? 'KES Equivalent' : 'USD Equivalent'}:
                    </span>
                    <span className="text-blue-700 font-semibold">
                      {selectedCurrency === 'USD' 
                        ? `KSh ${(parseFloat(amount) * 150).toFixed(2)}`
                        : `$${(parseFloat(amount) / 150).toFixed(2)}`
                      }
                    </span>
                  </div>
                  <p className="text-xs text-blue-600 mt-1 text-center">
                    Exchange rate: 1 USD = 150 KES
                  </p>
                </div>
              )}
            </div>

            {/* Payment Methods */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 mb-6">
              <label className="block text-lg font-bold text-[#001f3f] mb-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-xl flex items-center justify-center">
                  <i className="fas fa-wallet text-white text-sm"></i>
                </div>
                Payment Method
              </label>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {paymentMethods.map((method) => (
                  <PaymentMethod
                    key={method.id}
                    id={method.id}
                    name={method.name}
                    icon={method.icon}
                    color={method.color}
                    active={selectedMethod === method.id}
                    onClick={() => handleMethodChange(method.id)}
                  />
                ))}
              </div>
            </div>

            {/* Dynamic Form Section */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6">
              {selectedMethod === 'bank' && (
                <BankTransferForm 
                  onBankTransferClick={handleBankTransferClick}
                  amount={amount}
                  programType={programType}
                  currency={selectedCurrency}
                />
              )}
              
              {selectedMethod === 'mobile' && (
                <MobileMoneyForm 
                  onMobileMoneyClick={handleMobileMoneyClick}
                  amount={amount}
                  programType={programType}
                  currency={selectedCurrency}
                />
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-80">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 sticky top-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-xl flex items-center justify-center">
                  <i className="fas fa-lock text-white text-lg"></i>
                </div>
                <h3 className="font-bold text-[#001f3f] text-lg">Secure Payment</h3>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                All transactions are protected with bank-level security. Your payment information is encrypted and never stored on our servers.
              </p>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <i className="fas fa-check-circle text-green-600"></i>
                  <span className="text-green-800 text-sm font-medium">256-bit SSL Encrypted</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <i className="fas fa-check-circle text-green-600"></i>
                  <span className="text-green-800 text-sm font-medium">PCI DSS Compliant</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <i className="fas fa-exchange-alt text-blue-600"></i>
                  <span className="text-blue-800 text-sm font-medium">USD & KES Supported</span>
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-semibold text-[#001f3f] mb-3 text-sm">Accepted Payment Methods</h4>
                <div className="flex items-center justify-center gap-4">
                  <i className="fab fa-cc-visa text-3xl text-gray-600 hover:scale-110 transition-transform"></i>
                  <i className="fab fa-cc-mastercard text-3xl text-gray-600 hover:scale-110 transition-transform"></i>
                  <i className="fas fa-university text-3xl text-gray-600 hover:scale-110 transition-transform"></i>
                  <i className="fas fa-mobile-alt text-3xl text-gray-600 hover:scale-110 transition-transform"></i>
                </div>
              </div>

              {/* Support Info */}
              <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                <h4 className="font-semibold text-[#001f3f] mb-2 text-sm">Need Help?</h4>
                <p className="text-blue-700 text-xs leading-relaxed">
                  Contact our finance team at <strong>newtoninstituteoftechnology@gmail.com</strong> for payment assistance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ProcessingModal 
        isOpen={showProcessingModal}
        progress={progress}
      />
      
      <SuccessModal 
        isOpen={showSuccessModal}
        amount={amount}
        programType={programType}
        onClose={closeSuccessModal}
      />
      
      <PayPalModal 
        isOpen={showPaypalModal}
        amount={amount}
        programType={programType}
        onClose={closePaypalModal}
        onConfirm={confirmPaypalPayment}
      />
    </div>
  );
};

export default PaymentForm;