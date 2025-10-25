export default function CardHeader({ children, className = '' }) {
  return (
    <div
      className={`primaryColor p-1 rounded-full flex items-center justify-between w-fit shadow-inner my-5 mx-auto ${className}`}
    >
      {children}
    </div>
  );
}

