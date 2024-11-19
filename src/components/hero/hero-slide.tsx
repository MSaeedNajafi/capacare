import { Button } from '@/components/common/button';
import { CustomButtonColor } from '@/components/common/button/enums';
import { Text } from '@/components/common/text';
import { SanityImage } from '@/components/sanity-image';
import { CallToAction } from '@/lib/common-types/call-to-action';

export interface HeroSlideProps {
  toptitle?: string;
  maintitle: string;
  subtitle: string;
  heroImage: any;
  heroCtas: CallToAction[];
}

const getButtonColor = (buttonType: string): CustomButtonColor => {
  const parsedType = buttonType.replace('btn-', '').toLowerCase();
  const matchedColor = Object.values(CustomButtonColor).find((color) => color.toLowerCase() === parsedType);

  return matchedColor ?? CustomButtonColor.Primary;
};

export const HeroSlide = ({ ...content }: HeroSlideProps) => {
  const { heroImage, toptitle, maintitle, subtitle, heroCtas } = content;

  return (
    <div className="relative h-[calc(100vh_-_5.75rem)] w-full">
      <SanityImage imageAsset={heroImage.image} imageAlt={heroImage.alt} priority fill={true} className="object-cover object-center" />
      <div className="absolute inset-0 z-10 bg-black bg-opacity-40" />
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center text-secondary-400">
        {toptitle && (
          <Text variant="h2" className="mb-2 text-2xl md:text-3xl">
            {toptitle}
          </Text>
        )}
        <Text variant="h1" className="mb-4 text-4xl font-bold md:text-5xl">
          {maintitle}
        </Text>
        <Text variant="span" className="mb-8 max-w-2xl text-xl md:text-2xl">
          {subtitle}
        </Text>
        <div className="flex flex-wrap justify-center gap-4">
          {heroCtas.map((button, index) => (
            <Button key={index} color={getButtonColor(button.buttonType)} size="lg" radius="md" className="font-bold">
              {button.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};
