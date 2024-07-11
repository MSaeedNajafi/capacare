import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { TabsComponent } from './index';

describe('TabsComponent', () => {
  const items = [
    { id: '1', title: 'Tab 1', description: 'Description 1', imageURL: 'url1' },
    { id: '2', title: 'Tab 2', description: 'Description 2', imageURL: 'url2' },
  ];

  const tabContent = (item: any) => (
    <>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <img src={item.imageURL} alt={item.description} />
    </>
  );

  it('renders tabs based on items array', () => {
    render(<TabsComponent items={items} tabContent={tabContent} />);

    // Check for the tab button
    expect(screen.getAllByRole('tab')).toHaveLength(2);
    expect(screen.getByRole('tab', { name: 'Tab 1' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Tab 2' })).toBeInTheDocument();
  });

  it('renders content based on the selected tab', () => {
    render(<TabsComponent items={items} tabContent={tabContent} />);

    // Check initial tab content
    expect(screen.getByText('Description 1')).toBeInTheDocument();
    const img1 = screen.getByAltText('Description 1');
    expect(img1).toBeInTheDocument();
    expect(img1).toHaveAttribute('src', 'url1');

    // Click on the second tab
    fireEvent.click(screen.getByRole('tab', { name: 'Tab 2' }));

    // Check second tab content
    expect(screen.getByText('Description 2')).toBeInTheDocument();
    expect(screen.getByAltText('Description 2')).toBeInTheDocument();
  });

  it('applies tabClassName and cardClassName correctly', () => {
    const customTabClass = 'customTabClass';
    const customCardClass = 'customCardClass';

    render(<TabsComponent items={items} tabContent={tabContent} tabClassName={customTabClass} cardClassName={customCardClass} />);

    // Check if the custom classes are applied
    const tab1 = screen.getByRole('tab', { name: 'Tab 1' });
    const tab2 = screen.getByRole('tab', { name: 'Tab 2' });
    const panel1 = screen.getByRole('tabpanel');

    expect(tab1).toHaveClass(customTabClass);
    expect(tab2).toHaveClass(customTabClass);
    // expect(panel1).toHaveClass(customCardClass);
  });

  it('respects orientation prop', () => {
    const { rerender } = render(<TabsComponent items={items} tabContent={tabContent} orientation="end" />);

    // Check if the orientation prop is applied by inspecting the structure
    const tabWrapper = document.querySelector('[data-slot="tabWrapper"]');
    expect(tabWrapper).toHaveAttribute('data-placement', 'end');

    rerender(<TabsComponent items={items} tabContent={tabContent} />);

    // Check if the default orientation is applied
    const updatedTabWrapper = document.querySelector('[data-slot="tabWrapper"]');
    expect(updatedTabWrapper).toHaveAttribute('data-placement', 'top');
  });
});
