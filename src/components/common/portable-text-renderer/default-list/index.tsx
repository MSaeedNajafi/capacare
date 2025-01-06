/**
 * List components and utilities for handling nested content:
 * - extractListItems: Recursively extracts text content from React nodes
 * - ListItem: Individual list item with bullet point and text
 * - DefaultList: Renders array of strings as bulleted list
 */

import { Text } from '@/components/common/text';
import React from 'react';

export const extractListItems = (children: React.ReactNode): string[] => {
  return React.Children.toArray(children)
    .map((child) => {
      if (!React.isValidElement(child)) return '';

      const elementProps = (child as { props: { children?: React.ReactNode } }).props;
      const content = elementProps.children;

      if (typeof content === 'string') return content;

      if (Array.isArray(content)) {
        return content
          .map((item) => {
            if (typeof item === 'string') return item;
            if (React.isValidElement(item)) {
              const nestedProps = (item as { props: { children?: React.ReactNode } }).props;
              const nestedContent = nestedProps.children;
              return typeof nestedContent === 'string' ? nestedContent : '';
            }
            return '';
          })
          .join('');
      }

      return '';
    })
    .filter(Boolean);
};

interface ListItemProps {
  children: React.ReactNode;
  small?: boolean;
}

export const ListItem = ({ children, small = false }: ListItemProps) => (
  <li className="group flex items-start gap-4 transition-all duration-200" role="listitem">
    <span
      className={`mt-1.5 flex-shrink-0 rounded-full bg-primary-500
      ${small ? 'h-2 w-2' : 'h-3 w-3'} 
      shadow-sm transition-all duration-200`}
      aria-hidden="true"
    />
    <Text variant="span">{children}</Text>
  </li>
);

interface DefaultListProps {
  items: readonly string[];
  small?: boolean;
}

export const DefaultList = ({ items, small = false }: DefaultListProps) => (
  <ul className="mb-6 space-y-4" role="list">
    {items.map((item) => (
      <ListItem key={item} small={small}>
        {item}
      </ListItem>
    ))}
  </ul>
);
