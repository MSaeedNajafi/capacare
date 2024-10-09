import { ReactNode } from 'react';
import classNames from 'classnames';
import { HeadingLevels, Text } from '@/components/common/text';

export interface SectionProps {
  children: ReactNode;
  backGroundColor?: 'background' | 'secondary' | 'warning' | 'danger';
  sectionTitle?: string;
  sectionTitleVariant?: HeadingLevels;
  sectionSubtitle?: string;
  sectionSubtitleVariant?: 'p';
  verticalPadding?: boolean;
  horizontalPadding?: boolean;
}

export const Section = ({
  children,
  backGroundColor = 'background',
  sectionTitle,
  sectionTitleVariant,
  sectionSubtitle,
  sectionSubtitleVariant,
  verticalPadding = true,
  horizontalPadding = true,
}: SectionProps) => {
  const verticalPaddingClasses = 'py-16 md:py-40';
  const horizontalPaddingClasses = 'px-6 md:px-16 lg:px-28 xl:px-40';
  const hasTitle = sectionTitle || sectionSubtitle;

  return (
    <section
      className={classNames(
        { [verticalPaddingClasses]: verticalPadding },
        `full-width-section overflow-hidden bg-${backGroundColor} -mx-6 gap-4 md:-mx-16 lg:-mx-28 xl:-mx-40 text-${backGroundColor}-foreground`,
      )}
    >
      <div className={classNames({ [horizontalPaddingClasses]: horizontalPadding })}>
        {hasTitle && (
          <hgroup>
            {sectionTitle && (
              <Text variant={sectionTitleVariant} className="mb-8">
                {sectionTitle}
              </Text>
            )}
            {sectionSubtitle && <Text variant={sectionSubtitleVariant}>{sectionSubtitle}</Text>}
          </hgroup>
        )}
        <div className={classNames({ 'mt-24': hasTitle })}>{children}</div>
      </div>
    </section>
  );
};
