/**
 * HeroSlide Component - A responsive, full-width hero section with image background
 * Features:
 * - Full viewport height minus header
 * - Background image with overlay
 * - Responsive text sizing
 * - Multiple CTA buttons support
 * - External/internal link handling
 * - Customizable button styles
 *
 * @prop toptitle - Optional secondary heading displayed above main title
 * @prop maintitle - Primary heading text
 * @prop subtitle - Supporting text displayed below main title
 * @prop image - SanityImage data object containing asset and alt text
 * @prop ctas - Array of CallToAction objects for buttons
 *   - href: URL for button link
 *   - label: Button text
 *   - buttonType: Determines button color scheme
 */

import { Button } from '@/components/common/button';
import { CustomButtonColor } from '@/components/common/button/enums';
import { Text } from '@/components/common/text';
import { SanityImage } from '@/components/sanity-image';
import { CallToAction } from '@/lib/common-types/call-to-action';
import { SanityImageData } from '@/lib/common-types/image';
import Link from 'next/link';

export interface HeroSlideProps {
  toptitle?: string;
  maintitle: string;
  subtitle: string;
  image: SanityImageData;
  ctas: CallToAction[];
}

const getButtonColor = (buttonType: string): CustomButtonColor => {
  const parsedType = buttonType.replace('btn-', '').toLowerCase();
  const matchedColor = Object.values(CustomButtonColor).find((color) => color.toLowerCase() === parsedType);

  return matchedColor ?? CustomButtonColor.Primary;
};

export const HeroSlide = ({ ...content }: HeroSlideProps) => {
  const { image, toptitle, maintitle, subtitle, ctas } = content;
  const isExternalLink = (href: string) => href.startsWith('http') || href.startsWith('https');

  return (
    <div className="relative h-[calc(100vh_-_5.75rem)] w-full">
      <SanityImage imageAsset={image.asset} imageAlt={image.alt} priority fill={true} className="object-cover object-center" />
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
          {ctas.map((button, index) => {
            if (isExternalLink(button.href)) {
              return (
                <a key={index} href={button.href} target="_blank" rel="noopener noreferrer" className="inline-block">
                  <Button color={getButtonColor(button.buttonType)} size="lg" radius="md" className="font-bold">
                    {button.label}
                  </Button>
                </a>
              );
            }

            return (
              <Link key={index} href={button.href} className="inline-block">
                <Button color={getButtonColor(button.buttonType)} size="lg" radius="md" className="font-bold">
                  {button.label}
                </Button>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
