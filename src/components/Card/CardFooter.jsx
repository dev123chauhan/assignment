export default function CardFooter({ children, className = '' }){
  return (
    <div className={`px-6 ${className}`}>
      {children}
    </div>
  );
};