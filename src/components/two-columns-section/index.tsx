// components/TwoColumnLayout.tsx

import classNames from 'classnames';
import { ReactNode } from 'react';

interface TwoColumnLayoutProps {
  leftContent: ReactNode;
  rightContent: ReactNode;
  reverseOnMobile?: boolean;
}

export const TwoColumnLayout = ({ leftContent, rightContent, reverseOnMobile = false }: TwoColumnLayoutProps) => {
  return (
    <div className={classNames('flex flex-col md:flex-row', { 'md:flex-row-reverse': reverseOnMobile }, 'items-center md:items-start')}>
      <div className="w-full p-4 md:w-1/2">{leftContent}</div>
      <div className="w-full p-4 md:w-1/2">{rightContent}</div>
    </div>
  );
};
