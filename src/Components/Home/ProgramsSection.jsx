import { Link } from 'react-router-dom';
import PlantImg from '../../assets/plant.jpg';
import IctImg from '../../assets/ict.avif';
import BeautyImg from '../../assets/beauty.jpg';


const ProgramsSection = () => {
  const programs = [
    {
      id: 'plant-operator',
      title: 'Plant Operator',
      description: 'Certificate IV in Plant Operation with hands-on training in heavy machinery operation and safety protocols.',
      image: PlantImg,
      path: '/courses/technical',
      alt: 'Student operating an excavator at a construction training site' // Improved
    },
    {
      id: 'ict',
      title: 'ICT Programs',
      description: 'Cutting-edge courses in Full Stack Development, Cybersecurity, Data Science, and Machine Learning.',
      image: IctImg,
      path: '/courses/ict',
      alt: 'Developer working on a laptop with multiple coding screens visible' // Improved
    },
    {
      id: 'beauty-therapy',
      title: 'Beauty & Wellness',
      description: 'Comprehensive training in beauty therapy, wellness practices, spa treatments, and holistic care with nationally recognized certification.',
      image: BeautyImg,
      path: '/courses/beauty',
      alt: 'Student practicing facial treatment in a modern beauty therapy classroom' // Improved
    }
  ];

  return (
    <section className="py-12 px-3 bg-gray-200" aria-labelledby="featured-programs-heading">
      <div className="w-11/12 max-w-10xl mx-auto">
        <div className="text-center mb-12">
          <h2 
            id="featured-programs-heading"
            className="font-montserrat font-bold text-4xl text-[#001f3f] relative inline-block mb-6"
          >
            Featured Programs
          </h2>
          <p className="text-[#666] text-lg">
            Explore our industry-leading vocational training programs
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program) => (
            <article 
              key={program.id}
              className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl flex flex-col"
            >
              <figure className="h-48 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.alt}
                  className="w-full h-full object-cover rounded-t-xl transition-all duration-300 ease-in-out hover:scale-105"
                  loading="lazy"
                  width={400}
                  height={192}
                />
              </figure>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-montserrat font-bold text-2xl text-[#001f3f] mb-4">
                  {program.title}
                </h3>
                <p className="text-[#666] mb-6 flex-grow">
                  {program.description}
                </p>
                <Link
                  to={program.path}
                  className="bg-[#001f3f] text-white py-3 px-6 rounded-full mx-auto font-semibold inline-block transition-all duration-300 ease-in-out hover:bg-[#d4af37] hover:-translate-y-1 hover:shadow-lg hover:shadow-[rgba(230,57,70,0.3)] text-center"
                  data-program={program.id}
                  aria-label={`Learn more about ${program.title} program`}
                >
                  Learn More
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;