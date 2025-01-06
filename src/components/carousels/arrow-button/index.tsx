/**
 * Arrow Component - A reusable navigation arrow that renders in different directions and states.
 * Features:
 * - Four arrow directions (left, right, up, down)
 * - Disabled state with reduced opacity
 * - Light/dark color variants
 * - Screen reader accessibility
 * - Tailwind styling with transitions
 *
 * @prop disabled - Controls the arrow's disabled state
 * @prop arrowType - Sets arrow direction (left/right/up/down)
 * @prop arrowDark - Optional toggle for dark color variant
 * @prop onClick - Click handler for arrow interaction
 */

import { FaArrowLeft, FaArrowRight, FaArrowUp, FaArrowDown } from 'react-icons/fa'; // Import your desired arrow icons
import React from 'react';

export enum ArrowType {
  left = 'Left',
  right = 'Right',
  up = 'Up',
  down = 'Down',
}

interface ArrowProps {
  disabled: boolean;
  arrowType: ArrowType;
  arrowDark?: boolean;
  onClick: (e: React.MouseEvent<HTMLOrSVGElement>) => void;
}

export const Arrow = ({ disabled, arrowType, arrowDark, onClick }: ArrowProps) => {
  const baseClasses = 'w-7 h-7 absolute top-1/2 transform -translate-y-1/2 cursor-pointer z-10 transition-opacity duration-300';
  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';
  const colorClasses = arrowDark ? 'text-black text-opacity-50' : 'text-white';
  const positionClasses = arrowType === ArrowType.left ? 'left-0' : 'right-0';

  const renderArrowIcon = () => {
    switch (arrowType) {
      case ArrowType.left:
        return <FaArrowLeft />;
      case ArrowType.right:
        return <FaArrowRight />;
      case ArrowType.up:
        return <FaArrowUp />;
      case ArrowType.down:
        return <FaArrowDown />;
      default:
        return null;
    }
  };

  return (
    <div role="button" onClick={onClick} className={`${baseClasses} ${disabledClasses} ${colorClasses} ${positionClasses}`}>
      <span className="sr-only">{arrowType} Arrow</span>
      {renderArrowIcon()}
    </div>
  );
};
