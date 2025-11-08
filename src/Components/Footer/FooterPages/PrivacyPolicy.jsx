import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div id="privacy-policy" className="page active">
      <section className="bg-white py-20">
        <div className="container mx-auto w-11/12 max-w-7xl">
          <div className="bg-white rounded-xl shadow-[0_5px_15px_rgba(0,0,0,0.1)] p-12 max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-[#003366] font-bold font-montserrat mb-4 text-4xl">Privacy Policy</h1>
              <p className="text-gray-600 text-lg">Last Updated: October 15, 2025</p>
            </div>
            
            <div className="bg-[#F1FAEE] rounded-xl p-6 mb-8">
              <h3 className="text-[#003366] font-bold font-montserrat mb-4 text-xl">Table of Contents</h3>
              <ul className="list-none m-0">
                <li className="mb-2"><a href="#section1" className="text-[#1D3557] flex items-center gap-2 transition-all hover:text-[#E63946] hover:translate-x-1"><i className="fas fa-chevron-right text-[#E63946]"></i> Introduction</a></li>
                <li className="mb-2"><a href="#section2" className="text-[#1D3557] flex items-center gap-2 transition-all hover:text-[#E63946] hover:translate-x-1"><i className="fas fa-chevron-right text-[#E63946]"></i> Information We Collect</a></li>
                <li className="mb-2"><a href="#section3" className="text-[#1D3557] flex items-center gap-2 transition-all hover:text-[#E63946] hover:translate-x-1"><i className="fas fa-chevron-right text-[#E63946]"></i> How We Use Your Information</a></li>
                <li className="mb-2"><a href="#section4" className="text-[#1D3557] flex items-center gap-2 transition-all hover:text-[#E63946] hover:translate-x-1"><i className="fas fa-chevron-right text-[#E63946]"></i> Data Security</a></li>
                <li className="mb-2"><a href="#section5" className="text-[#1D3557] flex items-center gap-2 transition-all hover:text-[#E63946] hover:translate-x-1"><i className="fas fa-chevron-right text-[#E63946]"></i> Your Rights</a></li>
                <li className="mb-2"><a href="#section6" className="text-[#1D3557] flex items-center gap-2 transition-all hover:text-[#E63946] hover:translate-x-1"><i className="fas fa-chevron-right text-[#E63946]"></i> Cookies and Tracking</a></li>
                <li className="mb-2"><a href="#section7" className="text-[#1D3557] flex items-center gap-2 transition-all hover:text-[#E63946] hover:translate-x-1"><i className="fas fa-chevron-right text-[#E63946]"></i> Changes to This Policy</a></li>
              </ul>
            </div>
            
            <div className="mb-12">
              <h2 id="section1" className="text-[#003366] font-bold font-montserrat pb-2 border-b-2 border-[#A8DADC] mb-6 text-2xl">1. Introduction</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">Newton Institute of Technology ("we", "us", or "our") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, and disclose your personal information when you use our website and services.</p>
              <p className="mb-4 text-gray-700 leading-relaxed">This policy applies to all visitors, students, faculty, and staff who interact with our digital platforms. By using our services, you consent to the practices described in this policy.</p>
            </div>
            
            <div className="mb-12">
              <h2 id="section2" className="text-[#003366] font-bold font-montserrat pb-2 border-b-2 border-[#A8DADC] mb-6 text-2xl">2. Information We Collect</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">We collect several types of information for various purposes to provide and improve our services to you:</p>
              
              <h3 className="text-[#1D3557] font-bold font-montserrat my-6 text-xl">Personal Information</h3>
              <p className="mb-4 text-gray-700 leading-relaxed">When you interact with us, we may collect:</p>
              <ul className="my-4 ml-8">
                <li className="mb-2 relative pl-4">Contact information (name, email, phone number, address)</li>
                <li className="mb-2 relative pl-4">Demographic information (age, gender, nationality)</li>
                <li className="mb-2 relative pl-4">Academic records and educational history</li>
                <li className="mb-2 relative pl-4">Financial information for payment processing</li>
                <li className="mb-2 relative pl-4">Identification documents</li>
              </ul>
              
              <h3 className="text-[#1D3557] font-bold font-montserrat my-6 text-xl">Technical Information</h3>
              <p className="mb-4 text-gray-700 leading-relaxed">When you visit our website, we automatically collect:</p>
              <ul className="my-4 ml-8">
                <li className="mb-2 relative pl-4">IP address and device information</li>
                <li className="mb-2 relative pl-4">Browser type and version</li>
                <li className="mb-2 relative pl-4">Pages visited and time spent</li>
                <li className="mb-2 relative pl-4">Cookies and usage data</li>
              </ul>
            </div>
            
            <div className="mb-12">
              <h2 id="section3" className="text-[#003366] font-bold font-montserrat pb-2 border-b-2 border-[#A8DADC] mb-6 text-2xl">3. How We Use Your Information</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">We use the collected information for various purposes:</p>
              <ul className="my-4 ml-8">
                <li className="mb-2 relative pl-4">To provide and maintain our educational services</li>
                <li className="mb-2 relative pl-4">To process applications and enrollments</li>
                <li className="mb-2 relative pl-4">To communicate with you about programs, events, and updates</li>
                <li className="mb-2 relative pl-4">To process payments and financial transactions</li>
                <li className="mb-2 relative pl-4">To improve our website and services</li>
                <li className="mb-2 relative pl-4">To comply with legal obligations</li>
              </ul>
              
              <h3 className="text-[#1D3557] font-bold font-montserrat my-6 text-xl">Legal Basis for Processing</h3>
              <p className="mb-4 text-gray-700 leading-relaxed">We process your personal information based on:</p>
              <ul className="my-4 ml-8">
                <li className="mb-2 relative pl-4">Your consent</li>
                <li className="mb-2 relative pl-4">The necessity to perform our contractual obligations</li>
                <li className="mb-2 relative pl-4">Compliance with legal requirements</li>
                <li className="mb-2 relative pl-4">Legitimate interests pursued by the institution</li>
              </ul>
            </div>
            
            <div className="mb-12">
              <h2 id="section4" className="text-[#003366] font-bold font-montserrat pb-2 border-b-2 border-[#A8DADC] mb-6 text-2xl">4. Data Security</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. These measures include:</p>
              <ul className="my-4 ml-8">
                <li className="mb-2 relative pl-4">Secure servers and data encryption</li>
                <li className="mb-2 relative pl-4">Regular security assessments</li>
                <li className="mb-2 relative pl-4">Access controls and authentication procedures</li>
                <li className="mb-2 relative pl-4">Staff training on data protection</li>
              </ul>
              <p className="mb-4 text-gray-700 leading-relaxed">Despite our efforts, no security measures are 100% secure. We cannot guarantee absolute security but we commit to promptly addressing any breaches.</p>
            </div>
            
            <div className="mb-12">
              <h2 id="section5" className="text-[#003366] font-bold font-montserrat pb-2 border-b-2 border-[#A8DADC] mb-6 text-2xl">5. Your Rights</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">Under data protection laws, you have rights including:</p>
              <ul className="my-4 ml-8">
                <li className="mb-2 relative pl-4"><strong>Access:</strong> Request copies of your personal data</li>
                <li className="mb-2 relative pl-4"><strong>Rectification:</strong> Request correction of inaccurate data</li>
                <li className="mb-2 relative pl-4"><strong>Erasure:</strong> Request deletion of your personal data</li>
                <li className="mb-2 relative pl-4"><strong>Restriction:</strong> Request limitation of processing</li>
                <li className="mb-2 relative pl-4"><strong>Portability:</strong> Request transfer of your data</li>
                <li className="mb-2 relative pl-4"><strong>Objection:</strong> Object to certain processing activities</li>
              </ul>
              <p className="mb-4 text-gray-700 leading-relaxed">To exercise these rights, please contact our Data Protection Officer at privacy@newton.edu.au.</p>
            </div>
            
            <div className="mb-12">
              <h2 id="section6" className="text-[#003366] font-bold font-montserrat pb-2 border-b-2 border-[#A8DADC] mb-6 text-2xl">6. Cookies and Tracking</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">We use cookies and similar tracking technologies to enhance your experience on our website:</p>
              <ul className="my-4 ml-8">
                <li className="mb-2 relative pl-4"><strong>Essential Cookies:</strong> Necessary for website functionality</li>
                <li className="mb-2 relative pl-4"><strong>Analytics Cookies:</strong> Help us understand how visitors use our site</li>
                <li className="mb-2 relative pl-4"><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                <li className="mb-2 relative pl-4"><strong>Advertising Cookies:</strong> Deliver relevant marketing content</li>
              </ul>
              <p className="mb-4 text-gray-700 leading-relaxed">You can manage your cookie preferences through your browser settings. Note that disabling cookies may affect website functionality.</p>
            </div>
            
            <div className="mb-12">
              <h2 id="section7" className="text-[#003366] font-bold font-montserrat pb-2 border-b-2 border-[#A8DADC] mb-6 text-2xl">7. Changes to This Policy</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">We may update this Privacy Policy periodically. We will notify you of significant changes by posting the new policy on this page and updating the "Last Updated" date.</p>
              <p className="mb-4 text-gray-700 leading-relaxed">We encourage you to review this policy regularly to stay informed about how we protect your information.</p>
            </div>
            
            <div className="italic text-gray-500 mt-12 pt-4 border-t border-gray-200">
              <p>This Privacy Policy is effective as of October 15, 2025.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;