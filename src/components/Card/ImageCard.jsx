import img from "../../assets/image.png"
export default function ImageCard({ src, alt }){
  return (
    <div className="aspect-square rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition-transform duration-300">
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        onError={(e) => {
          e.target.src = img;
        }}
      />
    </div>
  );
};