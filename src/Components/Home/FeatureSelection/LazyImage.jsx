const LazyImage = ({ src, alt, width, height, className }) => {
  return (
    <img 
      src={src} 
      width={width} 
      height={height} 
      alt={alt} 
      loading="lazy"
      className={`w-full object-cover ${className}`}
    />
  );
};

export default LazyImage;