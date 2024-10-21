import { CircleCarousel } from 'src/components/sponsors/circle-carousel';
import { SponsorSlide } from '@/components/sponsors/types';

interface SponsorsSectionProps {
  sponsors: SponsorSlide[];
}

export const Sponsors = ({ sponsors }: SponsorsSectionProps) => {
  return (
    <div className="mt-8 md:mt-20 lg:-mt-16">
      <CircleCarousel sponsorSlides={sponsors} />
    </div>
  );
};
