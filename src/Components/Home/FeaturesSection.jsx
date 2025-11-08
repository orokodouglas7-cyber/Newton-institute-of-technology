import FeatureCard from './FeatureSelection/FeatureCard';
import SectionHeader from './FeatureSelection/SectionHeader';

const features = [
  {
    title: "Expert Faculty",
    description: "Learn from industry professionals and academic experts dedicated to your success.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
  },
  {
    title: "State-of-the-Art Facilities",
    description: "Our modern labs and classrooms provide the perfect environment for learning and innovation.",
    image: "https://images.unsplash.com/photo-1541178735493-479c1a27ed24?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
  },
  {
    title: "Professional Training",
    description: "Hands-on training in our beauty salons and other professional facilities.",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <SectionHeader 
          title="Why Choose Newton Institute Of Technology?" 
          subtitle="Discover what makes our institution stand out from the rest" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;