import CTAButton from '../Buttons/CTAButton.jsx';
import VideoBackground from './Hero/VideoBackground.jsx';
import HeroContent from './Hero/HeroContent.jsx';

// Import videos with explicit extensions
const videos = [
  new URL('../../assets/Hero Videos/1.mp4', import.meta.url).href,
  new URL('../../assets/Hero Videos/2.mp4', import.meta.url).href,
  new URL('../../assets/Hero Videos/3.mp4', import.meta.url).href,
  new URL('../../assets/Hero Videos/4.mp4', import.meta.url).href,
  new URL('../../assets/Hero Videos/5.mp4', import.meta.url).href,
];

const HeroSection = () => {
  return (
    <section className="hero relative h-100 overflow-hidden">
      <VideoBackground videos={videos} />
      <div className="relative z-10 h-full flex items-center justify-center px-4">
        <HeroContent />
      </div>
    </section>
  );
};

export default HeroSection;
