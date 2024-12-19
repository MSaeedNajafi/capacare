'use client';

import { useEffect, useState } from 'react';
import { SanityImageData } from '@/lib/common-types/image';
import { SanityImage } from '@/components/sanity-image';

interface ImageTransitionProps {
  currentImageData: SanityImageData;
  className?: string;
  alt?: string;
}

export const ImageTransition = ({ currentImageData, className = '', alt = 'Image transition' }: ImageTransitionProps) => {
  const [currentImage, setCurrentImage] = useState(currentImageData);
  const [nextImage, setNextImage] = useState(currentImageData);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (currentImageData !== currentImage) {
      setIsTransitioning(true);
      setNextImage(currentImageData);

      const timer = setTimeout(() => {
        setCurrentImage(currentImageData);
        setIsTransitioning(false);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [currentImageData, currentImage]);

  const containerClasses = `relative overflow-hidden ${className}`.trim();
  const imageWrapperClasses = 'absolute inset-0 overflow-hidden rounded-xl';
  const overlayClasses = `
    absolute inset-0 z-20 bg-gradient-to-r 
    from-[#D84A4A]/30 via-transparent to-[#0B1F3A]/30 
    mix-blend-overlay
  `.trim();
  const darkOverlayClasses = 'absolute inset-0 z-20 bg-black/20';

  return (
    <div className={containerClasses}>
      {/* Current image */}
      <div className={imageWrapperClasses}>
        <div className={overlayClasses}></div>
        <div className={darkOverlayClasses}></div>
        <SanityImage
          imageAsset={currentImage.asset}
          imageAlt={currentImage.alt}
          fill
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000`}
        />
      </div>

      {/* Next image */}
      <div className={imageWrapperClasses}>
        <div className={overlayClasses}></div>
        <div className={darkOverlayClasses}></div>
        <SanityImage
          imageAsset={nextImage.asset}
          imageAlt={nextImage.alt}
          fill
          sizes="100vw"
          className={`
             object-cover transition-opacity duration-500 
             ${isTransitioning ? 'opacity-100' : 'opacity-0'}
           `.trim()}
        />
      </div>
    </div>
  );
};
