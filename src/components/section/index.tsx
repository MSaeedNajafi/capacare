import { Text } from '@/components/common/text';
import { HeadingLevels } from '@/lib/common-types/text';
import { CustomSectionColor } from '@/lib/utils/design-tokens/design-tokens';
import classNames from 'classnames';
import { ReactNode } from 'react';

export interface SectionProps {
  children: ReactNode;
  sectionTitle?: string;
  sectionTitleVariant?: HeadingLevels;
  sectionSubtitle?: string;
  backgroundColor?: CustomSectionColor;
  childrenClassName?: string;
  verticalPadding?: boolean;
  horizontalPadding?: boolean;
}

export const Section = ({
  children,
  backgroundColor = CustomSectionColor.Background,
  sectionTitle,
  sectionTitleVariant,
  sectionSubtitle,
  childrenClassName,
  verticalPadding = true,
}: SectionProps) => {
  const verticalPaddingClasses = 'py-16 md:py-40';
  const hasTitle = sectionTitle || sectionSubtitle;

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
            <hgroup>
              {sectionTitle && (
                <Text variant={sectionTitleVariant} className="mb-4 transition-[margin-bottom] lg:mb-8">
                  {sectionTitle}
                </Text>
              )}

              {sectionSubtitle && (
                <Text className="lg:max-w-[60%]" variant="p">
                  {sectionSubtitle}
                </Text>
              )}
            </hgroup>
          )}
          <div className={classNames({ 'mt-8 lg:mt-24': hasTitle }, childrenClassName, 'w-full transition-[margin-top]')}>{children}</div>
        </div>
      </div>
    </section>
  );
};
