export default function IconButton({ onClick, img: Img, ariaLabel }) {
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel}
      className="p-4 gradientBg rounded-full transition-all duration-300 shadow-lg flex items-center justify-center"
    >
      {Img && typeof Img === "string" ? (
        <img src={Img} alt={ariaLabel} className="w-4 h-4" />
      ) : (
        Img && <Img size={15} className="buttonTextColor" />
      )}
    </button>
  );
}
