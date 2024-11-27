import { Text } from '@/components/common/text';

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
  <ul className="space-y-5" role="list">
    {items.map((item) => (
      <ListItem key={item} small={small}>
        {item}
      </ListItem>
    ))}
  </ul>
);
