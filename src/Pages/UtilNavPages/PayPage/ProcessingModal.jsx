const ProcessingModal = ({ isOpen, progress }) => {
  if (!isOpen) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-content">
        <div className="text-center">
          <div className="modal-icon bg-gradient-to-r from-[#001f3f] to-[#0f3a6b]">
            <i className="fas fa-spinner loader text-white text-2xl"></i>
          </div>
          
          <h2 className="modal-title">Submitting Payment Details</h2>
          <p className="modal-subtitle">
            Please wait while we securely record your student details and payment reference.
          </p>
          
          <div className="space-y-6 max-w-2xl mx-auto">
            {/* Progress Section */}
            <div className="space-y-4">
              <div className="progress-bar">
                <div className="progress" style={{ width: `${progress}%` }}></div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">Processing submission...</span>
                <span className="text-lg font-bold text-[#001f3f]">{progress}% Complete</span>
              </div>
            </div>
            
            {/* Status Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              <div className="content-box text-center">
                <i className="fas fa-user-check text-blue-600 text-2xl mb-3"></i>
                <h4 className="font-semibold text-gray-800 mb-1">Student Details</h4>
                <p className="text-sm text-gray-600">Recording Information</p>
              </div>
              <div className="content-box text-center">
                <i className="fas fa-receipt text-green-600 text-2xl mb-3"></i>
                <h4 className="font-semibold text-gray-800 mb-1">Payment Reference</h4>
                <p className="text-sm text-gray-600">Bank/M-Pesa Code</p>
              </div>
              <div className="content-box text-center">
                <i className="fas fa-database text-purple-600 text-2xl mb-3"></i>
                <h4 className="font-semibold text-gray-800 mb-1">Submission</h4>
                <p className="text-sm text-gray-600">Creating Record</p>
              </div>
            </div>
            
            {/* Security Notice */}
            <div className="content-box bg-blue-50 border-blue-200">
              <div className="flex items-center justify-center gap-3">
                <i className="fas fa-info-circle text-blue-600 text-lg"></i>
                <p className="text-blue-700 text-center">
                  Your payment details are being securely recorded for institutional verification.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessingModal;