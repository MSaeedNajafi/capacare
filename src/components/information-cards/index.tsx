/**
 * InformationCardsSection Component - A responsive section displaying featured image and information cards.
 * Features:
 * - Two-column layout on XL screens
 * - Adaptive height image display
 * - Responsive grid system
 * - Shadow and rounded corner styling
 * - Dynamic information cards rendering
 * - Hidden image on smaller screens
 *
 * @prop featuredImage - SanityImageData object containing image asset and alt text
 * @prop informationCards - Array of InformationCardType objects to display
 */

import { SanityImageData } from '@/lib/common-types/image';
import { InformationCard as InformationCardType } from '@/lib/common-types/information-card';
import { InformationCard } from '@/components/information-cards/information-card';
import { SanityImage } from '@/components/sanity-image';

interface InformationCardsProps {
  featuredImage: SanityImageData;
  informationCards: InformationCardType[];
}

export const InformationCardsSection = async ({ featuredImage, informationCards }: InformationCardsProps) => {
  return (
    <>
      <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
        {/* Left Column - Image with adaptive height */}
        {featuredImage?.asset && (
          <div className="relative hidden h-full xl:block">
            <div className="absolute inset-0">
              <SanityImage
                imageAsset={featuredImage.asset}
                imageAlt={featuredImage.alt}
                className="h-full w-full rounded-lg object-cover shadow-md"
                height="100%"
                width="100%"
              />
            </div>
          </div>
        )}

        {/* Right Column - Content */}
        <div className="space-y-8">
          {informationCards.map((card) => (
            <InformationCard key={card.key} content={card.content} icon={card.icon} title={card.title} />
          ))}
        </div>
      </div>
    </>
  );
};
