export default function BaseCard({ children, className = '' }) {
  return (
      <div className={`cardColor rounded-3xl shadow-2xl  ${className}`}>
      {children}
    </div>
  )
}
