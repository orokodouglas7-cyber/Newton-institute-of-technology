import ContactHero from '../Components/Contact/ContactHero.jsx';
import ContactInfo from '../Components/Contact/ContactInfo.jsx';
import ContactForm from '../Components/Contact/ContactForm.jsx';
import MapSection from '../Components/Contact/MapSection.jsx';
import CTASection from '../Components/Home/CTASection.jsx';

const ContactPage = () => {
  return (
    <div className="contact-page bg-[#F8F9FA]">
      <ContactHero />
      
      <section className="contact-section py-16 px-4">
        <div className="container max-w-6xl mx-auto">
          <div className="section-title text-center mb-12">
            <h2 className="text-3xl font-bold text-[#001f3f] mb-4">Get In Touch</h2>
            <p className="text-[#64748b] max-w-2xl mx-auto">
              We'd love to hear from you! Reach out with any questions or inquiries about our programs, admissions process, or campus facilities.
            </p>
          </div>
          
          <div className="contact-container flex flex-col lg:flex-row gap-8">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>

      <MapSection />
      <CTASection />
    </div>
  );
};

export default ContactPage;