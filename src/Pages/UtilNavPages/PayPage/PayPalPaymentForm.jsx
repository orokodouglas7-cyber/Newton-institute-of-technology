const PayPalPaymentForm = ({ onPaypalClick, amount, programType }) => {
  return (
    <div id="paypalPaymentForm">
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-[#001f3f] to-[#0f3a6b] rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#ffd700] rounded-xl flex items-center justify-center">
              <i className="fab fa-paypal text-[#001f3f] text-xl"></i>
            </div>
            <div>
              <h3 className="text-xl font-bold">Pay with PayPal</h3>
              <p className="text-blue-100 text-sm">Secure international payments</p>
            </div>
          </div>
          
          <p className="text-blue-100 mb-4 leading-relaxed">
            You will be redirected to PayPal to complete your payment securely. 
            All transactions are protected by PayPal's buyer protection.
          </p>
          
          <button
            type="button"
            onClick={onPaypalClick}
            className="w-full bg-[#ffd700] text-[#001f3f] py-4 rounded-2xl font-bold text-lg hover:bg-[#ffed4e] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center gap-3"
          >
            <i className="fab fa-paypal text-xl"></i>
            Continue to PayPal
          </button>
        </div>

        <div className="bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-2xl p-5 text-[#001f3f] shadow-lg">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 bg-[#001f3f] rounded-full flex items-center justify-center">
              <i className="fas fa-info-circle text-[#ffd700] text-sm"></i>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-2">PayPal Payment Benefits</h4>
              <ul className="space-y-1 text-sm">
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-green-600"></i>
                  <span>Buyer protection on all transactions</span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-green-600"></i>
                  <span>No need to share card details</span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-green-600"></i>
                  <span>Instant payment confirmation</span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-green-600"></i>
                  <span>International currency support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayPalPaymentForm;