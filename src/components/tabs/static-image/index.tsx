interface StaticImageProps {
  staticImage: string;
}

export const StaticImage = ({ staticImage }: StaticImageProps) => {
  const imageWrapperClasses = 'absolute inset-0 overflow-hidden rounded-xl';
  const overlayClasses = `
      absolute inset-0 z-20 bg-gradient-to-r 
      from-[#D84A4A]/30 via-transparent to-[#0B1F3A]/30 
      mix-blend-overlay
    `.trim();
  const darkOverlayClasses = 'absolute inset-0 z-20 bg-black/20';
  const imageClasses = 'h-full w-full object-cover';

  return (
    <div className={imageWrapperClasses}>
      <div className={overlayClasses}></div>
      <div className={darkOverlayClasses}></div>
      <img src={staticImage} alt={'Static Tab Image'} className={`${imageClasses}`} />
    </div>
  );
};
