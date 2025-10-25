import { useState, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import BaseCard from "../Card/BaseCard";
import PrimaryButton from "../Button/PrimaryButton";
import GalleryControls from "./GalleryControls";
import ImageCard from "../Card/ImageCard";
import img from "../../assets/image.png";
import vector from "../../assets/Vector.png";
import frame from "../../assets/frame.png";
export default function GalleryWidget() {
  const sliderRef = useRef(null);
  const [images, setImages] = useState([img, img, img, img, img, img]);
  const handlePrevImage = () => {
    sliderRef.current?.slickPrev();
  };
  const handleNextImage = () => {
    sliderRef.current?.slickNext();
  };
  const handleAddImage = () => {
    const newImage = img;
    setImages([...images, newImage]);
  };
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <BaseCard className="p-2">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <img src={vector} alt="" className="w-8 h-8" />
          <PrimaryButton>Gallery</PrimaryButton>
        </div>
        <GalleryControls
          onPrev={handlePrevImage}
          onNext={handleNextImage}
          onAddImage={handleAddImage}
        />
      </div>
      <div className="relative">
        <img
          src={frame}
          alt="Frame"
          className="absolute left-0 top-1/2 transform -translate-y-1/2 w-10 h-10 z-10"
        />
        <Slider ref={sliderRef} {...settings} className="ml-12">
          {images.map((img, idx) => (
            <div key={idx} className="px-2">
              <ImageCard src={img} alt={`Gallery ${idx + 1}`} />
            </div>
          ))}
        </Slider>
      </div>
    </BaseCard>
  );
}
