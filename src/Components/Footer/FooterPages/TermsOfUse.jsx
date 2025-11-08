import React from 'react';

const TermsOfUse = () => {
  return (
    <div id="terms-of-use" className="page">
      <section className="bg-white py-20">
        <div className="container mx-auto w-11/12 max-w-7xl">
          <div className="bg-white rounded-xl shadow-[0_5px_15px_rgba(0,0,0,0.1)] p-12 max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-[#003366] font-bold font-montserrat mb-4 text-4xl">Terms of Use</h1>
              <p className="text-gray-600 text-lg">Last Updated: October 15, 2025</p>
            </div>
            
            <div className="bg-[#F1FAEE] rounded-xl p-6 mb-8">
              <h3 className="text-[#003366] font-bold font-montserrat mb-4 text-xl">Table of Contents</h3>
              <ul className="list-none m-0">
                <li className="mb-2"><a href="#terms-section1" className="text-[#1D3557] flex items-center gap-2 transition-all hover:text-[#E63946] hover:translate-x-1"><i className="fas fa-chevron-right text-[#E63946]"></i> Acceptance of Terms</a></li>
                <li className="mb-2"><a href="#terms-section2" className="text-[#1D3557] flex items-center gap-2 transition-all hover:text-[#E63946] hover:translate-x-1"><i className="fas fa-chevron-right text-[#E63946]"></i> Use of Our Services</a></li>
                <li className="mb-2"><a href="#terms-section3" className="text-[#1D3557] flex items-center gap-2 transition-all hover:text-[#E63946] hover:translate-x-1"><i className="fas fa-chevron-right text-[#E63946]"></i> Intellectual Property</a></li>
                <li className="mb-2"><a href="#terms-section4" className="text-[#1D3557] flex items-center gap-2 transition-all hover:text-[#E63946] hover:translate-x-1"><i className="fas fa-chevron-right text-[#E63946]"></i> User Accounts</a></li>
                <li className="mb-2"><a href="#terms-section5" className="text-[#1D3557] flex items-center gap-2 transition-all hover:text-[#E63946] hover:translate-x-1"><i className="fas fa-chevron-right text-[#E63946]"></i> Prohibited Activities</a></li>
                <li className="mb-2"><a href="#terms-section6" className="text-[#1D3557] flex items-center gap-2 transition-all hover:text-[#E63946] hover:translate-x-1"><i className="fas fa-chevron-right text-[#E63946]"></i> Disclaimers</a></li>
                <li className="mb-2"><a href="#terms-section7" className="text-[#1D3557] flex items-center gap-2 transition-all hover:text-[#E63946] hover:translate-x-1"><i className="fas fa-chevron-right text-[#E63946]"></i> Limitation of Liability</a></li>
                <li className="mb-2"><a href="#terms-section8" className="text-[#1D3557] flex items-center gap-2 transition-all hover:text-[#E63946] hover:translate-x-1"><i className="fas fa-chevron-right text-[#E63946]"></i> Governing Law</a></li>
              </ul>
            </div>
            
            <div className="mb-12">
              <h2 id="terms-section1" className="text-[#003366] font-bold font-montserrat pb-2 border-b-2 border-[#A8DADC] mb-6 text-2xl">1. Acceptance of Terms</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">By accessing or using the Newton Institute of Technology website and services (collectively, the "Services"), you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our Services.</p>
              <p className="mb-4 text-gray-700 leading-relaxed">These terms may be updated periodically. Your continued use of the Services after changes constitutes acceptance of the modified terms.</p>
            </div>
            
            <div className="mb-12">
              <h2 id="terms-section2" className="text-[#003366] font-bold font-montserrat pb-2 border-b-2 border-[#A8DADC] mb-6 text-2xl">2. Use of Our Services</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">You may use our Services only for lawful purposes and in accordance with these Terms. You agree not to use the Services:</p>
              <ul className="my-4 ml-8">
                <li className="mb-2 relative pl-4">In any way that violates applicable laws or regulations</li>
                <li className="mb-2 relative pl-4">To exploit, harm, or attempt to exploit or harm minors</li>
                <li className="mb-2 relative pl-4">To transmit any malicious software or code</li>
                <li className="mb-2 relative pl-4">To impersonate or attempt to impersonate the Institute or its representatives</li>
              </ul>
              <p className="mb-4 text-gray-700 leading-relaxed">We reserve the right to terminate or suspend your access to the Services for violation of these Terms.</p>
            </div>
            
            <div className="mb-12">
              <h2 id="terms-section3" className="text-[#003366] font-bold font-montserrat pb-2 border-b-2 border-[#A8DADC] mb-6 text-2xl">3. Intellectual Property</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">All content on our website and within our Services, including text, graphics, logos, images, and software, is the property of Newton Institute of Technology or its content suppliers and protected by copyright and other intellectual property laws.</p>
              
              <h3 className="text-[#1D3557] font-bold font-montserrat my-6 text-xl">Limited License</h3>
              <p className="mb-4 text-gray-700 leading-relaxed">We grant you a limited, non-exclusive, non-transferable license to access and use the Services for personal, non-commercial purposes. This license does not permit:</p>
              <ul className="my-4 ml-8">
                <li className="mb-2 relative pl-4">Resale or commercial use of our content</li>
                <li className="mb-2 relative pl-4">Modification of our content</li>
                <li className="mb-2 relative pl-4">Use of any data mining or extraction tools</li>
                <li className="mb-2 relative pl-4">Removal of copyright or proprietary notices</li>
              </ul>
            </div>
            
            <div className="mb-12">
              <h2 id="terms-section4" className="text-[#003366] font-bold font-montserrat pb-2 border-b-2 border-[#A8DADC] mb-6 text-2xl">4. User Accounts</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">To access certain features of our Services, you may need to create an account. You agree to:</p>
              <ul className="my-4 ml-8">
                <li className="mb-2 relative pl-4">Provide accurate and complete registration information</li>
                <li className="mb-2 relative pl-4">Maintain the security of your account credentials</li>
                <li className="mb-2 relative pl-4">Notify us immediately of any unauthorized account use</li>
                <li className="mb-2 relative pl-4">Accept responsibility for all activities under your account</li>
              </ul>
              <p className="mb-4 text-gray-700 leading-relaxed">We reserve the right to suspend or terminate accounts that violate these Terms or for any reason at our discretion.</p>
            </div>
            
            <div className="mb-12">
              <h2 id="terms-section5" className="text-[#003366] font-bold font-montserrat pb-2 border-b-2 border-[#A8DADC] mb-6 text-2xl">5. Prohibited Activities</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">When using our Services, you must not:</p>
              <ul className="my-4 ml-8">
                <li className="mb-2 relative pl-4">Engage in any harassing, threatening, or abusive behavior</li>
                <li className="mb-2 relative pl-4">Upload or transmit viruses or malicious code</li>
                <li className="mb-2 relative pl-4">Attempt to gain unauthorized access to our systems</li>
                <li className="mb-2 relative pl-4">Interfere with the proper functioning of our Services</li>
                <li className="mb-2 relative pl-4">Use our Services for any illegal or unauthorized purpose</li>
                <li className="mb-2 relative pl-4">Collect information about other users without consent</li>
              </ul>
            </div>
            
            <div className="mb-12">
              <h2 id="terms-section6" className="text-[#003366] font-bold font-montserrat pb-2 border-b-2 border-[#A8DADC] mb-6 text-2xl">6. Disclaimers</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">Our Services are provided "as is" without warranties of any kind, either express or implied. We do not warrant that:</p>
              <ul className="my-4 ml-8">
                <li className="mb-2 relative pl-4">The Services will be uninterrupted or error-free</li>
                <li className="mb-2 relative pl-4">Defects will be corrected</li>
                <li className="mb-2 relative pl-4">The Services are free of viruses or other harmful components</li>
                <li className="mb-2 relative pl-4">The content is accurate, complete, or current</li>
              </ul>
              <p className="mb-4 text-gray-700 leading-relaxed">We make no representations about the suitability of the information contained in our Services for any purpose.</p>
            </div>
            
            <div className="mb-12">
              <h2 id="terms-section7" className="text-[#003366] font-bold font-montserrat pb-2 border-b-2 border-[#A8DADC] mb-6 text-2xl">7. Limitation of Liability</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">To the maximum extent permitted by law, Newton Institute of Technology shall not be liable for:</p>
              <ul className="my-4 ml-8">
                <li className="mb-2 relative pl-4">Any indirect, incidental, or consequential damages</li>
                <li className="mb-2 relative pl-4">Loss of data, profits, or business opportunities</li>
                <li className="mb-2 relative pl-4">Damages resulting from your use or inability to use the Services</li>
                <li className="mb-2 relative pl-4">Unauthorized access to or alteration of your transmissions</li>
              </ul>
              <p className="mb-4 text-gray-700 leading-relaxed">Our total liability for any claims under these Terms shall not exceed the amount you paid to access our Services in the last 12 months.</p>
            </div>
            
            <div className="mb-12">
              <h2 id="terms-section8" className="text-[#003366] font-bold font-montserrat pb-2 border-b-2 border-[#A8DADC] mb-6 text-2xl">8. Governing Law</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">These Terms shall be governed by and construed in accordance with the laws of the State of Victoria, Australia, without regard to its conflict of law principles.</p>
              <p className="mb-4 text-gray-700 leading-relaxed">Any disputes arising from these Terms or your use of our Services shall be subject to the exclusive jurisdiction of the courts located in Melbourne, Victoria.</p>
            </div>
            
            <div className="italic text-gray-500 mt-12 pt-4 border-t border-gray-200">
              <p>These Terms of Use are effective as of October 15, 2025.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfUse;