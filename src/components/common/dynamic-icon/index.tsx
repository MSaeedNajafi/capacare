import * as MdIcons from 'react-icons/md';
import React from 'react';
import { IconBaseProps } from 'react-icons';

interface DynamicIconProps extends IconBaseProps {
  iconName?: string;
}

export const DynamicIcon = ({ iconName, ...props }: DynamicIconProps) => {
  if (!iconName) return null;

  const IconComponent = (MdIcons as { [key: string]: React.ComponentType<IconBaseProps> })[iconName];

  if (!IconComponent) return null;

  return <IconComponent {...props} />;
};
