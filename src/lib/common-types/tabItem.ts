import { IconType } from 'react-icons';
import React from 'react';

export interface TabItem {
  key: string;
  title: string;
  Icon: IconType;
  Content: React.ComponentType;
  image: string;
}
