'use client';
import { Tabs, Tab, Card, CardBody } from '@nextui-org/react';
import style from './style.module.css';

export const TabsComponent: React.FC<{ items: any[]; tabContent: (item: any) => JSX.Element }> = ({ items, tabContent }) => {
  return (
    <Tabs size="lg" radius="none" className={style.herotabs} aria-label="Dynamic tabs" items={items} placement="end">
      {(item) => (
        <Tab key={item.id} title={item.title} className={style.herocard}>
          <Card radius="none">
            <CardBody>{tabContent(item)}</CardBody>
          </Card>
        </Tab>
      )}
    </Tabs>
  );
};
