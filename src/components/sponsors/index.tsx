import { CircleCarousel } from 'src/components/sponsors/circle-carousel';
import { SponsorSlide } from '@/components/sponsors/types';

interface SponsorsSectionProps {
  sponsors: SponsorSlide[];
}

export const Sponsors = ({ sponsors }: SponsorsSectionProps) => {
  return (
    <div className="-mt-10 lg:mt-0 2xl:-mt-10">
      <CircleCarousel sponsorSlides={sponsors} />
    </div>
  );
};
