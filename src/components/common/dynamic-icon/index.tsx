/**
 * A dynamic icon component that renders Material Design icons based on string name.
 * Takes an optional iconName prop to specify which icon to render, plus standard IconBaseProps.
 * Returns null if iconName is missing or invalid.
 */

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
