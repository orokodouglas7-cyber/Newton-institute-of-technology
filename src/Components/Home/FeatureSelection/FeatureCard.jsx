import LazyImage from './LazyImage';

const FeatureCard = ({ feature }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="feature-img">
        <LazyImage 
          src={feature.image} 
          alt={feature.title} 
          width="500" 
          height="300"
          className="h-48"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-blue-800 mb-2">{feature.title}</h3>
        <p className="text-gray-600">{feature.description}</p>
      </div>
    </div>
  );
};

export default FeatureCard;