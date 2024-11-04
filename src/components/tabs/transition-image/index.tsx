import { useEffect, useState } from 'react';

interface ImageTransitionProps {
  currentImageUrl: string;
  className?: string;
  alt?: string;
}

export const ImageTransition = ({ currentImageUrl, className = '', alt = 'Image transition' }: ImageTransitionProps) => {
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

  const containerClasses = `relative overflow-hidden ${className}`.trim();
  const imageWrapperClasses = 'absolute inset-0 overflow-hidden rounded-xl';
  const overlayClasses = `
    absolute inset-0 z-20 bg-gradient-to-r 
    from-[#D84A4A]/30 via-transparent to-[#0B1F3A]/30 
    mix-blend-overlay
  `.trim();
  const darkOverlayClasses = 'absolute inset-0 z-20 bg-black/20';
  const imageClasses = 'h-full w-full object-cover';

  return (
    <div className={containerClasses}>
      {/* Current image */}
      <div className={imageWrapperClasses}>
        <div className={overlayClasses}></div>
        <div className={darkOverlayClasses}></div>
        <img src={currentImage} alt={alt} className={`${imageClasses} transition-opacity duration-1000`} />
      </div>

      {/* Next image */}
      <div className={imageWrapperClasses}>
        <div className={overlayClasses}></div>
        <div className={darkOverlayClasses}></div>
        <img
          src={nextImage}
          alt={alt}
          className={`
            ${imageClasses} 
            transition-opacity duration-500 
            ${isTransitioning ? 'opacity-100' : 'opacity-0'}
          `.trim()}
        />
      </div>
    </div>
  );
};
