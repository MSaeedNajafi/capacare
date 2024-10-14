import { CircleCarousel } from 'src/components/sponsors/circle-carousel';
import { SponsorSlide } from '@/components/sponsors/types';

interface SponsorsSectionProps {
  sponsors: SponsorSlide[];
}

export const Sponsors = ({ sponsors }: SponsorsSectionProps) => {
  return (
    <div className="md:mt-20 lg:mt-0">
      <CircleCarousel sponsorSlides={sponsors} />
    </div>
  );
};
