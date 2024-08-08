import React from 'react';

interface DividerProps {
  className?: string;
}

const Divider = ({ className = '' }: DividerProps) => {
  const defaultClasses = 'border-t border-gray-300 my-4';

  return <div className={`${defaultClasses} ${className}`} />;
};

export default Divider;
