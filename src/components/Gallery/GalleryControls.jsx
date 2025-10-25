import {  Plus } from "lucide-react";
import SecondaryButton from "../Button/SecondaryButton";
import IconButton from "../Button/IconButton";
import leftArrow from "../../assets/leftArrow.png"
import rightArrow from "../../assets/rightArrow.png"
export default function GalleryControls({ onPrev, onNext, onAddImage }){
  return (
    <div className="flex items-center gap-3">
      <SecondaryButton onClick={onAddImage} icon={Plus}>
        ADD IMAGE
      </SecondaryButton>
      <IconButton 
        onClick={onPrev} 
        img={leftArrow}
        ariaLabel="Previous image"
      />
      <IconButton
        onClick={onNext} 
        img={rightArrow}
        ariaLabel="Next image"
      />
    </div>
  );
};