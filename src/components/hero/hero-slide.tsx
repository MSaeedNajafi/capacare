import { Button } from '@/components/common/button';
import { Text } from '@/components/common/text';
import { SanityImage } from '@/components/sanity-image';
import { BorderRadius, ComponentSize, CustomColor } from '@/lib/utils/design-tokens/design-tokens';

// Todo Eemeli: Define interfaces based on Sanity schema
interface CallToAction {
  label: string;
  href: string;
  buttonType: any;
}

export interface HeroSlideProps {
  topTitle?: string;
  mainTitle: string;
  subTitle: string;
  heroImage: any;
  heroCtas: CallToAction[];
}

const getButtonColor = (buttonType: string): CustomColor => {
  const parsedType = buttonType.replace('btn-', '').toLowerCase();
  const matchedColor = Object.values(CustomColor).find((color) => color.toLowerCase() === parsedType);

  return matchedColor ?? CustomColor.Primary;
};

export const HeroSlide = ({ ...content }: HeroSlideProps) => {
  const { heroImage, topTitle, mainTitle, subTitle, heroCtas } = content;

  return (
    <div className="relative h-[calc(100vh_-_5.75rem)] w-full">
      <SanityImage imageAsset={heroImage.image} imageAlt={heroImage.alt} priority fill={true} className="object-cover object-center" />
      <div className="absolute inset-0 z-10 bg-black bg-opacity-40" />
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center text-secondary-400">
        {topTitle && (
          <Text variant="h2" className="mb-2 text-2xl md:text-3xl">
            {topTitle}
          </Text>
        )}
        <Text variant="h1" className="mb-4 text-4xl font-bold md:text-5xl">
          {mainTitle}
        </Text>
        <Text variant="span" className="mb-8 max-w-2xl text-xl md:text-2xl">
          {subTitle}
        </Text>
        <div className="flex flex-wrap justify-center gap-4">
          {heroCtas.map((button, index) => (
            <Button
              key={index}
              color={getButtonColor(button.buttonType)}
              size={ComponentSize.Large}
              radius={BorderRadius.Medium}
              className="font-bold"
            >
              {button.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};
