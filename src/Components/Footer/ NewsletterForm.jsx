import { FaPaperPlane } from 'react-icons/fa';

const NewsletterForm = () => {
  return (
    <div className="footer-newsletter">
      <h4 className="text-xl font-semibold mb-4 text-yellow-400">Newsletter</h4>
      <p className="mb-4 text-gray-300">
        Subscribe to our newsletter for the latest updates and articles.
      </p>
      <form className="bg-[#ffffff] rounded-md newsletter-form flex">
        <input 
          type="email" 
          name="email" 
          placeholder="Your Email" 
          required
          className="px-4 py-2 w-full rounded-l focus:outline-none text-gray-800"
        />
        <button 
          type="submit" 
          aria-label="Subscribe"
          className="bg-yellow-500 hover:bg-yellow-600 px-4 rounded-r transition-colors"
        >
          <FaPaperPlane className="text-white" />
        </button>
      </form>
    </div>
  );
};

export default NewsletterForm;