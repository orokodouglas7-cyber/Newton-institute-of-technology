import HeroSection from '../Components/Home/HeroSection';
import FeaturesSection from '../Components/Home/FeaturesSection';
import ProgramsSection from '../Components/Home/ProgramsSection';
import CTASection from '../Components/Home/CTASection';
import YouTubeCarousel from '../Components/Home/VideoPlay';

const HomePage = () => {
  
  return (
    <main>
      <HeroSection />
      <FeaturesSection />
      <ProgramsSection />
      <YouTubeCarousel  />
      <CTASection />
    </main>
  );
};

export default HomePage;