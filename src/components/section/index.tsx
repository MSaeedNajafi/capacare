import { Text } from '@/components/common/text';
import { HeadingLevels } from '@/lib/common-types/text';
import classNames from 'classnames';
import { ReactNode } from 'react';

export interface SectionProps {
  children: ReactNode;
  sectionTitle: string;
  sectionTitleVariant: HeadingLevels;
  sectionSubtitle: string;
  backgroundColor?: 'background' | 'secondary' | 'warning' | 'danger';
  childrenClassName?: string;
}

export const Section = ({
  children,
  backgroundColor = 'background', // background is the default white color
  sectionTitle,
  sectionTitleVariant,
  sectionSubtitle,
  childrenClassName,
}: SectionProps) => {
  return (
    <section
      className={`full-width-section bg-${backgroundColor} -mx-6 gap-4 py-16 md:-mx-16 md:py-40 lg:-mx-28 xl:-mx-40 text-${backgroundColor}-foreground`}
    >
      <div className="px-6 md:px-16 lg:px-28 xl:px-40">
        <hgroup>
          <Text variant={sectionTitleVariant} className="mb-4 transition-[margin-bottom] lg:mb-8">
            {sectionTitle}
          </Text>
          <Text variant="p">{sectionSubtitle}</Text>
        </hgroup>

        <div className={classNames(childrenClassName, 'mt-8 w-full transition-[margin-top] lg:mt-24')}>{children}</div>
      </div>
    </section>
  );
};
