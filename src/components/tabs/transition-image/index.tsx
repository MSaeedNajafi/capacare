import { useEffect, useState } from 'react';

export const ImageTransition = ({ currentImageUrl }: { currentImageUrl: string }) => {
  const [currentImage, setCurrentImage] = useState(currentImageUrl);
  const [nextImage, setNextImage] = useState(currentImageUrl);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (currentImageUrl !== currentImage) {
      setIsTransitioning(true);
      setNextImage(currentImageUrl);

      const timer = setTimeout(() => {
        setCurrentImage(currentImageUrl);
        setIsTransitioning(false);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [currentImageUrl, currentImage]);

  return (
    <div className="relative mb-16 h-[300px] sm:h-[450px]">
      {/* Current image */}
      <div className="absolute inset-0 overflow-hidden rounded-xl shadow-md">
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#D84A4A]/30 via-transparent to-[#0B1F3A]/30 mix-blend-overlay"></div>
        <div className="absolute inset-0 z-20 bg-black/20"></div>
        <img src={currentImage} alt="Medical professionals in training" className="h-full w-full object-cover transition-opacity duration-1000" />
      </div>

      {/* Next image */}
      <div className="absolute inset-0 overflow-hidden rounded-xl">
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#D84A4A]/30 via-transparent to-[#0B1F3A]/30 mix-blend-overlay"></div>
        <div className="absolute inset-0 z-20 bg-black/20"></div>
        <img
          src={nextImage}
          alt="Medical professionals in training"
          className={`h-full w-full object-cover transition-opacity duration-500 ${isTransitioning ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
    </div>
  );
};
