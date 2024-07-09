'use client';
import { Tabs, Tab, Card, CardBody } from '@nextui-org/react';
import classNames from 'classnames';
import style from './style.module.css';

interface Item {
  id: string;
  title: string;
}

interface TabsComponentProps {
  items: Item[];
  tabContent: (item: any) => JSX.Element; // must be used in a client component
  tabClassName?: string;
  cardClassName?: string;
  orientation?: 'top' | 'bottom' | 'start' | 'end';
}

export const TabsComponent: React.FC<TabsComponentProps> = ({ items, tabContent, tabClassName, cardClassName, orientation }) => {
  return (
    <Tabs size="lg" radius="none" className={style.herotabs} aria-label="Dynamic tabs" items={items} placement={orientation || 'top'}>
      {(item) => (
        <Tab key={item.id} title={item.title} className={classNames(style.herocard, tabClassName)}>
          <Card radius="none" className={cardClassName}>
            <CardBody>{tabContent(item)}</CardBody>
          </Card>
        </Tab>
      )}
    </Tabs>
  );
};
