export const DropdownMenu = ({ items, className = '' }) => {
  return (
    <ul className={`
      absolute left-0 mt-1 w-56 bg-white shadow-lg rounded-md 
      p-2 invisible group-hover:visible opacity-0 group-hover:opacity-100 
      transition-all duration-300 z-10 border border-gray-200 ${className}
    `}>
      {items.map((item, index) => (
        <li key={index}>
          <a 
            href={item.href} 
            className="
              flex items-center gap-2 px-4 py-2 text-blue-800 hover:text-yellow-500 
              hover:bg-navy-blue-50 rounded-md transition-colors
            "
          >
            {item.icon && <item.icon className="text-current" />} 
            {item.text}
          </a>
        </li>
      ))}
    </ul>
  );
};