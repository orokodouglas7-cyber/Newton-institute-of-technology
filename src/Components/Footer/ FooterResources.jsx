import { Link } from 'react-router-dom';

const FooterResources = () => {
  // These links match the ones in your UtilityNav component
  const resourceLinks = [
    { text: 'Clubs & Societies', path: '/clubs-and-societies' },
    { text: 'Student Life', path: '/student-life' },
    { text: 'FAQs', path: '/faqs' },
    { text: 'News & Events', path: '/news-and-events' },
    { text: 'Alumni', path: '/alumni-page' }
  ];

  return (
    <div className="footer-services">
      <h4 className="text-xl font-semibold mb-4 text-yellow-400">Resources</h4>
      <ul className="space-y-2">
        {resourceLinks.map((link, index) => (
          <li key={index}>
            <Link 
              to={link.path} 
              className="hover:text-yellow-400 transition-colors"
            >
              {link.text}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterResources;