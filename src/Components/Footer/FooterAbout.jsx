import SocialIcons from './SocialIcons';

const FooterAbout = () => {
  return (
    <div className="footer-about">
      <h3 className="text-2xl font-bold mb-4">
        Newton Institute <span className="text-yellow-400">of Technology</span>
      </h3>
      <p className="mb-4 text-gray-300">
        We Build Your Dream Career through quality technical education and vocational training.
      </p>
      <SocialIcons />
    </div>
  );
};

export default FooterAbout;