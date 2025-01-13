/**
 * Section Component - A layout component for creating structured page sections.
 * Features:
 * - Configurable background colors with matching text colors
 * - Flexible padding system for responsive layouts
 * - Optional title and subtitle with customizable styling
 * - Automatic spacing management between title and content
 * - Special handling for top sections
 * - Text alignment options
 * - Word highlighting capability for titles
 * - Responsive padding adjustments
 * - Container width constraints
 *
 * @prop children - React elements to be rendered within the section
 * @prop sectionTitle - Optional main title for the section
 * @prop sectionTitleVariant - HeadingLevel variant for the title
 * @prop sectionSubtitle - Optional subtitle text
 * @prop backgroundColor - Section background color ('background' | 'secondary' | 'warning' | 'danger')
 * @prop childrenClassName - Additional CSS classes for the children wrapper
 * @prop verticalPadding - Toggle vertical padding
 * @prop horizontalPadding - Toggle horizontal padding
 * @prop centerText - Center align text content
 * @prop isTopSection - Special styling for top sections
 * @prop highlightWordsFromEnd - Number of words to highlight from the end of the title
 */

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
      data-testid="section"
      className={classNames(
        { [verticalPaddingClasses]: verticalPadding },
        `text-${backgroundColor}-foreground overflow-hidden bg-${backgroundColor}`,
      )}
    >
      <div className="container mx-auto max-w-6xl p-6 xl:p-0">
        <div>
          {hasTitle && (
            <hgroup data-testid="section-hgroup" className={classNames({ 'text-center': centerText })}>
              {sectionTitle && (
                <Text
                  data-testid="section-title"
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
