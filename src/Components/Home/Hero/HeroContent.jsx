import { Link } from 'react-router-dom';

const HeroContent = () => {
  return (
    <div className="container mx-auto max-w-4xl px-4 text-center">
      <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-6 text-white animate-fadeIn">
        Shaping Futures Through Quality Education
      </h2>
      <p className="text-base sm:text-lg md:text-2xl mb-6 sm:mb-8 text-white animate-fadeIn delay-100">
        Newton Institute of Technology is a premier modern technical college accredited by TVETA and NTSA specializing in ICT, 
        Plant Operator, Driving, Hairdressing & Beauty Therapy, and Music.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 animate-fadeIn delay-200">
        <Link 
          to="/courses/ict"
          className="btn bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-1.5 px-3 sm:py-2 sm:px-6 rounded-md sm:rounded-lg transition-all transform hover:scale-105 text-xs sm:text-base"
        >
          Explore Programs
        </Link>
        <Link 
          to="/admissions"
          className="btn border-2 border-white hover:bg-white hover:text-blue-800 text-white font-bold py-1.5 px-3 sm:py-2 sm:px-5 rounded-md sm:rounded-lg transition-all transform hover:scale-105 text-xs sm:text-base"
        >
          Apply Now
        </Link>
      </div>
    </div>
  );
};

export default HeroContent;