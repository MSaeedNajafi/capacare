import React, { ReactNode } from 'react';
import classNames from 'classnames';
import { HeadingLevels, Text } from '@/components/common/text';

export interface SectionProps {
  children: ReactNode;
  backGroundColor?: 'background' | 'secondary' | 'warning' | 'danger';
  sectionTitle: string;
  sectionTitleVariant: HeadingLevels;
  sectionSubtitle: string;
  sectionSubtitleVariant: 'p';
}

export const Section = ({
  children,
  backGroundColor = 'background', // background is the default white color
  sectionTitle,
  sectionTitleVariant,
  sectionSubtitle,
  sectionSubtitleVariant,
}: SectionProps) => {
  return (
    <section
      className={classNames(
        `full-width-section bg-${backGroundColor} -mx-6 gap-4 py-16 md:-mx-16 md:py-40 lg:-mx-28 xl:-mx-40 text-${backGroundColor}-foreground`,
      )}
    >
      <div className="px-6 md:px-16 lg:px-28 xl:px-40">
        <hgroup>
          <Text variant={sectionTitleVariant} className="mb-8">
            {sectionTitle}
          </Text>
          <Text variant={sectionSubtitleVariant}>{sectionSubtitle}</Text>
        </hgroup>

        <div className="mt-24">{children}</div>
      </div>
    </section>
  );
};
