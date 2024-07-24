import React from 'react';

interface DividerProps {
  additionalClasses?: string;
}

const Divider: React.FC<DividerProps> = ({ additionalClasses = '' }) => {
  const defaultClasses = 'border-t border-gray-300 my-4';

  return <div className={`${defaultClasses} ${additionalClasses}`} />;
};

export default Divider;
