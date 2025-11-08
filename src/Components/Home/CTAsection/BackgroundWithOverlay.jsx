const BackgroundWithOverlay = ({ 
  imageUrl, 
  altText = "", 
  overlayColor = "bg-gray-900", 
  overlayOpacity = "opacity-75",
  children,
  className = "",
  imageClassName = "",
  overlayClassName = "",
  position = "absolute",
  lazyLoad = true
}) => {
  return (
    <div className={`${position} inset-0 z-0 ${className}`}>
      {imageUrl && (
        <img 
          src={imageUrl} 
          alt={altText}
          className={`w-full h-full object-cover ${imageClassName}`}
          loading={lazyLoad ? "lazy" : "eager"}
        />
      )}
      <div className={`absolute inset-0 ${overlayColor} ${overlayOpacity} ${overlayClassName}`}></div>
      {children}
    </div>
  );
};

export default BackgroundWithOverlay;