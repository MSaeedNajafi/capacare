import { render } from '@testing-library/react';
import { extractListItems, ListItem, DefaultList } from './index';

jest.mock('@/components/common/text', () => ({
  Text: ({ children }: any) => <span>{children}</span>,
}));

describe('extractListItems', () => {
  test('extracts text from simple elements', () => {
    const items = extractListItems([<div key="1">Item 1</div>, <div key="2">Item 2</div>]);
    expect(items).toEqual(['Item 1', 'Item 2']);
  });

  test('extracts text from nested elements', () => {
    const items = extractListItems([
      <div key="1">
        Item <strong>1</strong>
      </div>,
      <div key="2">
        <span>Item</span> 2
      </div>,
    ]);
    expect(items).toEqual(['Item 1', 'Item 2']);
  });
});

describe('ListItem', () => {
  test('renders with default size', () => {
    const { container } = render(<ListItem>Test item</ListItem>);
    const bullet = container.querySelector('span');
    expect(bullet).toHaveClass('h-3', 'w-3');
  });

  test('renders with small size', () => {
    const { container } = render(<ListItem small>Test item</ListItem>);
    const bullet = container.querySelector('span');
    expect(bullet).toHaveClass('h-2', 'w-2');
  });
});

describe('DefaultList', () => {
  test('renders list items from array', () => {
    const items = ['Item 1', 'Item 2'];
    const { getAllByRole } = render(<DefaultList items={items} />);
    const listItems = getAllByRole('listitem');
    expect(listItems).toHaveLength(2);
  });

  test('passes small prop to list items', () => {
    const items = ['Item 1'];
    const { container } = render(<DefaultList items={items} small />);
    const bullet = container.querySelector('span');
    expect(bullet).toHaveClass('h-2', 'w-2');
  });
});
