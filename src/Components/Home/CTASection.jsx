import BackgroundWithOverlay from './CTAsection/BackgroundWithOverlay';
import CTAContent from './CTAsection/CTAContent';
 

const CTASection = () => {
  return (
    <section className="relative py-7 px-4 text-white">
      <BackgroundWithOverlay 
        imageUrl="https://allegiance-educare.in/storage/uploads/colleges/14799739373.jpg"
        altText="Students learning"
      />
      
      <CTAContent 
        title="Ready to Start Your Journey?"
        description="Join hundreds of successful students who launched their careers at Newton Institute Of Technology."
      />
    </section>
  );
};

export default CTASection;