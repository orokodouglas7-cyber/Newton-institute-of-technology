const PayPalModal = ({ isOpen, amount, programType, onClose, onConfirm }) => {
  if (!isOpen) return null;

  const getProgramName = () => {
    switch(programType) {
      case 'ict': return 'ICT & Music Programs';
      case 'driving': return 'Driving & Plant Operator';
      case 'hairdressing': return 'Hair Dressing & Beauty Therapy';
      default: return 'Your Program';
    }
  };

  return (
    <div className="modal modal-open">
      <div className="modal-content">
        <div className="paypal-header">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-xl flex items-center justify-center">
              <i className="fab fa-paypal text-white text-2xl"></i>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#001f3f]">PayPal Payment Instructions</h2>
              <p className="text-gray-600">Complete your payment through PayPal</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 text-gray-600"
          >
            <i className="fas fa-times text-lg"></i>
          </button>
        </div>
        
        <div className="modal-grid">
          {/* Transfer Details */}
          <div className="content-box content-box-gradient">
            <h3 className="text-xl font-bold text-white mb-4">PayPal Transfer Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-white/20">
                <span className="text-blue-200 font-medium">PayPal Email:</span>
                <span className="font-semibold">payments@newtontech.ac.ke</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/20">
                <span className="text-blue-200 font-medium">Amount:</span>
                <span className="font-bold text-xl">${parseFloat(amount).toFixed(2)} USD</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/20">
                <span className="text-blue-200 font-medium">Program:</span>
                <span className="font-semibold">{getProgramName()}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-blue-200 font-medium">Reference:</span>
                <span className="font-semibold">Student ID + Program</span>
              </div>
            </div>
          </div>
          
          {/* Instructions */}
          <div className="content-box content-box-warning">
            <h4 className="font-bold text-[#001f3f] text-lg mb-4 flex items-center gap-3">
              <i className="fas fa-info-circle text-[#001f3f]"></i>
              Important Instructions
            </h4>
            <ul className="space-y-3 text-[#001f3f]">
              <li className="flex items-start gap-3">
                <span className="font-bold mt-0.5">•</span>
                <span>Include your <strong>Student ID</strong> in the payment note</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold mt-0.5">•</span>
                <span>Specify program: <strong>{getProgramName()}</strong></span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold mt-0.5">•</span>
                <span>Email receipt to <strong>accounts@newtontech.ac.ke</strong></span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold mt-0.5">•</span>
                <span>Allow 2-3 business days for processing</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Security Notice */}
        <div className="content-box bg-green-50 border-green-200 mt-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="fas fa-shield-alt text-white text-lg"></i>
            </div>
            <div>
              <h4 className="font-semibold text-green-800 text-lg">Security Verified</h4>
              <p className="text-green-700 mt-1">
                This is the official Newton Institute PayPal account. All transactions are protected by 
                PayPal's buyer protection policy. Never send payments to personal accounts.
              </p>
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={onConfirm}
            className="modal-button modal-button-primary flex-1"
          >
            <i className="fas fa-check-circle"></i>
            I've Completed Payment
          </button>
          <button
            onClick={onClose}
            className="modal-button modal-button-secondary flex-1"
          >
            <i className="fas fa-times"></i>
            Cancel Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default PayPalModal;