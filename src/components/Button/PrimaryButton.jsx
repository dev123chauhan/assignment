export default function PrimaryButton({ children, onClick }){
  return (
    <button
      onClick={onClick}
      className="px-6 py-3 primaryColor buttonTextColor rounded-2xl font-medium shadow-lg"
    >
      {children}
    </button>
  );
};