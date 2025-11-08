import { useMemo } from 'react';
import backgroundImage from '../../assets/hero contact.jpg';

const ContactHero = () => {
  // For potential future dynamic content
  const pageTitle = useMemo(() => (
    <>
      Contact <span className="text-yellow-400">N.I.T</span>
    </>
  ), []);

  const descriptionText = useMemo(() => (
    "We're here to help you with any questions about our programs, admissions, or campus life."
  ), []);

  return (
    <section 
      className="relative text-white py-6 px-4 text-center"
      aria-label="Contact N.I.T hero section"
    >
      {/* Background with overlay - improved semantics */}
      <figure className="absolute inset-0 z-0 m-0">
        <img 
          src={backgroundImage} 
          alt="N.I.T Campus background"
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
        />
        {/* Enhanced overlay with better color contrast */}
        <div className="absolute inset-0 bg-[#001f3f]/80 mix-blend-multiply"></div>
      </figure>
      
      {/* Content container */}
      <div className="max-w-4xl mx-auto relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          {pageTitle}
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
          {descriptionText}
        </p>
      </div>
    </section>
  );
};

export default ContactHero;