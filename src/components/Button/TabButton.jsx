export default function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`px-12 py-2 rounded-full font-medium text-md transition-all duration-300
        ${active
          ? 'buttonColor buttonTextColor'
          : 'textColor'
        }`} 
  >
      {children}
    </button>
  );
}
