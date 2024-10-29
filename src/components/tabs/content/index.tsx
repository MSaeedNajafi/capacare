import { Card } from '@nextui-org/react';
import { IconType } from 'react-icons';

interface ListItemProps {
  children: React.ReactNode;
  small?: boolean;
}

export const ListItem = ({ children, small = false }: ListItemProps) => (
  <li className="group flex items-start gap-4 transition-all duration-200" role="listitem">
    <span
      className={`mt-1.5 flex-shrink-0 rounded-full bg-gradient-to-br from-red-500 to-red-600 
      ${small ? 'h-2 w-2' : 'h-3 w-3'} 
      shadow-sm transition-all duration-200`}
      aria-hidden="true"
    />
    <span className="text-gray-700 transition-colors group-hover:text-gray-900">{children}</span>
  </li>
);

interface DefaultListProps {
  items: readonly string[];
  small?: boolean;
}

export const DefaultList = ({ items, small = false }: DefaultListProps) => (
  <ul className="space-y-5" role="list">
    {items.map((item) => (
      <ListItem key={item} small={small}>
        {item}
      </ListItem>
    ))}
  </ul>
);

interface IconItemProps {
  icon: IconType;
  content: string;
  small?: boolean;
}

export const IconItem = ({ icon: Icon, content, small = false }: IconItemProps) => (
  <div className="group flex items-center gap-4 transition-all duration-200">
    <div className="flex-shrink-0">
      <div
        className={`
        rounded-lg bg-gradient-to-br from-red-50 to-red-100 
        transition-colors duration-300 
        group-hover:from-red-100 group-hover:to-red-200
        ${small ? 'p-1.5' : 'p-3'}
      `}
      >
        <Icon className={`${small ? 'h-4 w-4' : 'h-6 w-6'} text-red-600`} />
      </div>
    </div>
    <span className="text-gray-700 group-hover:text-gray-900">{content}</span>
  </div>
);

interface ContentCardProps {
  items?: readonly string[];
  footer?: {
    title?: string;
    items?: readonly string[];
    content?: string;
  };
  customContent?: React.ReactNode;
}

interface GradientWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export const GradientWrapper = ({ children, className = '' }: GradientWrapperProps) => (
  <div className={`rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 p-6 shadow-inner ${className}`}>{children}</div>
);

export const ContentCard = ({ items = [], footer, customContent }: ContentCardProps) => (
  <Card className="group border border-neutral-200/80 bg-white p-8 shadow-md transition-all duration-300">
    <div className="space-y-8">
      {items.length > 0 && (
        <ul className="space-y-5">
          {items.map((item, index) => (
            <ListItem key={index}>{item}</ListItem>
          ))}
        </ul>
      )}

      {customContent}

      {footer && (
        <div className="rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 p-6 shadow-inner">
          {footer.title && <h3 className="mb-4 border-b border-gray-200 pb-2 font-semibold text-gray-900">{footer.title}</h3>}
          {footer.content && <p className="leading-relaxed text-gray-700">{footer.content}</p>}
          {footer.items}
        </div>
      )}
    </div>
  </Card>
);
