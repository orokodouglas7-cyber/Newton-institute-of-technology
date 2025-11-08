import { useEffect, useState } from 'react';

const VideoBackground = ({ videos }) => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videos.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [videos.length]);

  if (hasError) {
    return (
      <div className="absolute inset-0 z-0 bg-gray-900">
        <div className="absolute inset-0 bg-gray-900 opacity-70"></div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-0">
      {videos.map((video, index) => (
        <video
          key={index}
          autoPlay
          muted
          loop
          playsInline
          onError={() => setHasError(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === currentVideoIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      ))}
      <div className="absolute inset-0 bg-gray-900 opacity-65"></div>
    </div>
  );
};

export default VideoBackground;