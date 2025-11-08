import FooterAbout from './FooterAbout';
import FooterLinks from './FooterLinks';
import FooterResources from './ FooterResources';
import NewsletterForm from './ NewsletterForm';
import FooterBottom from './FooterBottom';

const Footer = () => {
  return (
    <footer className="bg-[#001f3f] text-white py-6 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <FooterAbout />
          <FooterLinks />
          <FooterResources />
          <NewsletterForm />
        </div>
        <FooterBottom />
      </div>
    </footer>
  );
};

export default Footer;