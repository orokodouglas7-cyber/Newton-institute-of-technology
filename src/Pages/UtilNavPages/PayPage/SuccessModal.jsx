const SuccessModal = ({ isOpen, amount, programType, onClose }) => {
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
        <div className="text-center">
          <div className="modal-icon bg-gradient-to-r from-green-500 to-emerald-600 success-animation">
            <i className="fas fa-check-circle text-white text-3xl"></i>
          </div>
          
          <h2 className="modal-title">Payment Details Submitted Successfully!</h2>
          <p className="modal-subtitle">
            Your student details and payment reference have been recorded. You will be mailed a receipt once your payment is verified by the institution.
          </p>

          <div className="modal-grid">
            {/* Submission Details */}
            <div className="content-box">
              <h3 className="text-xl font-bold text-[#001f3f] mb-4 flex items-center gap-3">
                <i className="fas fa-user-graduate text-green-600"></i>
                Submission Details
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-600">Amount Paid:</span>
                  <span className="font-bold text-green-600 text-xl">${parseFloat(amount).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-600">Program:</span>
                  <span className="font-semibold text-[#001f3f]">{getProgramName()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-600">Submission ID:</span>
                  <span className="font-mono text-sm font-bold text-[#001f3f]">NITPAY{Date.now().toString().slice(-8)}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Submission Date:</span>
                  <span className="font-semibold text-sm">{new Date().toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="content-box content-box-gradient">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                <i className="fas fa-clipboard-list text-[#ffd700]"></i>
                What Happens Next
              </h3>
              <ul className="space-y-3 text-white">
                <li className="flex items-start gap-3">
                  <i className="fas fa-search text-blue-300 mt-0.5"></i>
                  <span>Institution will verify your bank receipt/M-Pesa code</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="fas fa-receipt text-green-400 mt-0.5"></i>
                  <span>Official receipt will be emailed after verification</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="fas fa-shield-alt text-blue-300 mt-0.5"></i>
                  <span>Keep your bank receipt/M-Pesa code safe</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="fas fa-clock text-blue-300 mt-0.5"></i>
                  <span>Verification typically takes 24-48 hours</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <button
              onClick={onClose}
              className="modal-button modal-button-primary"
            >
              <i className="fas fa-check"></i>
              Finish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;