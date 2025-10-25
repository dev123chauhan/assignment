export default function SecondaryButton({ children, onClick, icon: Icon }){
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 secondaryColor  buttonTextColor font-bold rounded-full  transition-all duration-300 flex items-center gap-2 shadow-4xl text-sm"
    >
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
};