import React, { useState } from 'react';

const VideoCard = ({ video }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 group relative">
      {!isPlaying ? (
        <>
          {/* Thumbnail with play button */}
          <div 
            className="relative cursor-pointer"
            onClick={() => setIsPlaying(true)}
          >
            <img
              src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
              alt={video.alt}
              className="w-full aspect-video object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition-all duration-300 group-hover:bg-black/50">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Embedded YouTube player */
        <div className="relative w-full aspect-video">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1&autohide=1&showinfo=0&autoplay=1`}
            title={video.alt}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            frameBorder="0"
          />
        </div>
      )}
      <div className="p-4">
        <h3 className="text-white font-medium text-lg mb-1">{video.alt}</h3>
        {!isPlaying && (
          <div className="flex justify-between items-center">
            <span className="text-blue-400 text-sm">Click to Play</span>
            <span className="text-gray-400 text-xs">▶️</span>
          </div>
        )}
      </div>
    </div>
  );
};

const VideoScroller = () => {
  const videos = [
    {
      id: "CNEi8SS4RzM",
      alt: "Student"
    },
    {
      id: "bmp39N2j5Ls",
      alt: "ICT"
    },
    {
      id: "aAWJ27pJS0U",
      alt: "Plant Operator"
    },
    {
      id: "9LLqmyetRrM",
      alt: "Driving"
    }
  ];

  return (
    <div className="min-h-100 bg-white p-6 w-full">
      {/* Header Section */}
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-4xl font-bold text-gray-800 mb-4">
          Have a <span className="text-blue-600">Real Experience</span> With Us
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Immerse yourself in our premium video collection that brings you closer to reality
        </p>
      </header>

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {videos.map((video, index) => (
          <VideoCard key={index} video={video} />
        ))}
      </div>

      {/* Call-to-Action */}
      <div className="text-center mt-14">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/30">
          Explore More Videos
        </button>
      </div>
    </div>
  );
};

export default VideoScroller;