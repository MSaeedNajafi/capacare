import { Text } from '@/components/common/text';
import { HeadingLevels } from '@/lib/common-types/text';
import classNames from 'classnames';
import { ReactNode } from 'react';

export interface SectionProps {
  children: ReactNode;
  sectionTitle?: string;
  sectionTitleVariant?: HeadingLevels;
  sectionSubtitle?: string;
  backgroundColor?: 'background' | 'secondary' | 'warning' | 'danger';
  childrenClassName?: string;
  verticalPadding?: boolean;
  horizontalPadding?: boolean;
}

export const FullScreenSection = ({
  children,
  backgroundColor = 'background',
  sectionTitle,
  sectionTitleVariant,
  sectionSubtitle,
  childrenClassName,
  verticalPadding = true,
  horizontalPadding = true,
}: SectionProps) => {
  const verticalPaddingClasses = 'py-16 md:py-40';
  const horizontalPaddingClasses = 'px-6 md:px-16 lg:px-28 xl:px-40';
  const hasTitle = sectionTitle || sectionSubtitle;

  return (
    <div className="container max-w-full">
      <section
        className={classNames(
          { [verticalPaddingClasses]: verticalPadding },
          `overflow-hidden bg-${backgroundColor} text-${backgroundColor}-foreground`,
        )}
      >
        <div className={classNames({ [horizontalPaddingClasses]: horizontalPadding })}>
          {hasTitle && (
            <hgroup>
              {sectionTitle && (
                <Text variant={sectionTitleVariant} className="mb-4 transition-[margin-bottom] lg:mb-8">
                  {sectionTitle}
                </Text>
              )}

              {sectionSubtitle && <Text variant="p">{sectionSubtitle}</Text>}
            </hgroup>
          )}

          <div className={classNames({ 'mt-8 lg:mt-24': hasTitle }, childrenClassName, 'w-full transition-[margin-top]')}>{children}</div>
        </div>
      </section>
    </div>
  );
};
