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
      <div className="centered-header-section">
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
          {/* Left Column - Image with adaptive height */}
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

          {/* Right Column - Content */}
          <div className="space-y-8">
            {informationCards.map((card) => (
              <InformationCard key={card.key} content={card.content} icon={card.icon} title={card.title} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
