import { Text } from '@/components/common/text';
import { HeadingLevels } from '@/lib/common-types/text';
import classNames from 'classnames';
import { ReactNode } from 'react';

export type sectionColors = 'background' | 'secondary' | 'warning' | 'danger';

export interface SectionProps {
  children: ReactNode;
  sectionTitle?: string;
  sectionTitleVariant?: HeadingLevels;
  sectionSubtitle?: string;
  backgroundColor?: sectionColors;
  childrenClassName?: string;
  verticalPadding?: boolean;
  horizontalPadding?: boolean;
  centerText?: boolean;
  isTopSection?: boolean;
  highlightWordsFromEnd?: number;
}

export const Section = ({
  children,
  backgroundColor = 'background',
  sectionTitle,
  sectionTitleVariant,
  sectionSubtitle,
  childrenClassName,
  verticalPadding = true,
  centerText = false,
  isTopSection = false,
  highlightWordsFromEnd = 1,
}: SectionProps) => {
  const verticalPaddingClasses = isTopSection ? 'py-2 md:py-16' : 'py-16 md:py-40';
  const mainTitleMarginBottomClasses = isTopSection ? 'mb-2 lg:mb-4' : 'mb-4 lg:mb-8';

  const hasTitle = sectionTitle || sectionSubtitle;
  const contentMarginTopClasses = hasTitle && !isTopSection ? 'mt-8 lg:mt-24' : '';

  return (
    <section
      className={classNames(
        { [verticalPaddingClasses]: verticalPadding },
        `text-${backgroundColor}-foreground overflow-hidden bg-${backgroundColor}`,
      )}
    >
      <div className="container mx-auto max-w-6xl p-6 xl:p-0">
        <div>
          {hasTitle && (
            <hgroup className={classNames({ 'text-center': centerText })}>
              {sectionTitle && (
                <Text
                  variant={sectionTitleVariant}
                  className={classNames('transition-[margin-bottom]', mainTitleMarginBottomClasses)}
                  highlightWordsFromEnd={highlightWordsFromEnd}
                >
                  {sectionTitle}
                </Text>
              )}

              {sectionSubtitle && (
                <Text className={classNames('lg:max-w-[60%]', { 'mx-auto': centerText })} variant="p">
                  {sectionSubtitle}
                </Text>
              )}
            </hgroup>
          )}
          <div className={classNames(contentMarginTopClasses, childrenClassName, 'w-full transition-[margin-top]')}>{children}</div>
        </div>
      </div>
    </section>
  );
};
