const PaymentMethod = ({ 
  id, 
  name, 
  icon, 
  color = 'default',
  active = false,
  onClick 
}) => {
  // Simplified color configuration with guaranteed visibility
  const getStyles = () => {
    if (active) {
      if (color === 'gold') {
        return {
          container: 'bg-gradient-to-r from-yellow-400 to-yellow-300 border-2 border-yellow-500 shadow-lg',
          text: 'text-gray-900 font-bold',
          subtext: 'text-gray-800 font-medium',
          iconContainer: 'bg-gray-900',
          icon: 'text-yellow-400',
          check: 'bg-gray-900 border-gray-900 text-yellow-400'
        };
      }
      return {
        container: 'bg-gradient-to-r from-blue-900 to-blue-800 border-2 border-blue-900 shadow-lg',
        text: 'text-white font-bold',
        subtext: 'text-blue-100 font-medium',
        iconContainer: 'bg-white/20',
        icon: 'text-white',
        check: 'bg-white border-white text-blue-900'
      };
    }
    
    // Inactive state - ensuring high contrast
    return {
      container: 'bg-white border-2 border-gray-300 shadow-md hover:border-blue-500',
      text: 'text-gray-900 font-semibold', // Changed from gray-700 to gray-900
      subtext: 'text-gray-700 font-normal', // Changed from gray-500 to gray-700
      iconContainer: 'bg-gray-100',
      icon: color === 'gold' ? 'text-yellow-500' : 'text-blue-900',
      check: 'border-gray-400 bg-white'
    };
  };

  const styles = getStyles();

  return (
    <div 
      className={`
        w-full p-4 rounded-lg cursor-pointer transition-all duration-200
        ${styles.container}
        ${active ? 'scale-105' : 'hover:scale-102'}
      `}
      onClick={onClick}
      role="radio"
      aria-checked={active}
      tabIndex={0}
    >
      <div className="flex items-center gap-4">
        {/* Icon */}
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${styles.iconContainer}`}>
          {icon.includes('fa-') ? (
            <i className={`${icon} text-lg ${styles.icon}`}></i>
          ) : (
            <span className={`text-lg ${styles.icon}`}>{icon}</span>
          )}
        </div>
        
        {/* Text Content - FORCE DARK COLORS */}
        <div className="flex-1">
          <div className={`text-lg font-sans ${styles.text}`}>
            {name}
          </div>
          <div className={`text-sm font-sans mt-1 ${styles.subtext}`}>
            {active ? 'Selected' : 'Click to select this method'}
          </div>
        </div>
        
        {/* Checkbox */}
        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${styles.check}`}>
          {active && <i className="fas fa-check text-xs"></i>}
        </div>
      </div>
    </div>
  );
};

export default PaymentMethod;