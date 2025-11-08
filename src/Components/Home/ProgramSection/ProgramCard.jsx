import CTAButton from '../../Buttons/CTAButton';

const ProgramCard = ({ program }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <div className="text-4xl mb-4">{program.icon}</div>
      <h3 className="text-xl font-semibold text-navy-blue-800 text-center md:text-left mb-2">{program.title}</h3>
      <p className="text-gray-600 mb-4">{program.description}</p>
      <CTAButton href="/courses" variant="primary">
        Learn More
      </CTAButton>
    </div>
  );
};

export default ProgramCard;