'use client';

import React from 'react';
import { Tabs, Tab, Card, CardBody } from '@nextui-org/react';
import './style.module.css';
import { ParagraphIntro } from '@/ui/components/elements/paragraph_intro';
import { Image } from '@/ui/components/elements/image';

export interface ContentProps {
  id: string;
  title: string;
  description: string;
  imageURL: string;
  content?: string;
}

export const Hero: React.FC<{ contentProps: ContentProps[] }> = ({ contentProps }) => {
  return (
    <div className="flex w-full flex-col">
      <Tabs aria-label="Dynamic tabs" items={contentProps} placement="end">
        {(item) => (
          <Tab key={item.id} title={item.title}>
            <Card>
              <CardBody>
                <Image url={item.imageURL} text={item.description} />
                <ParagraphIntro text={item.description} />
              </CardBody>
            </Card>
          </Tab>
        )}
      </Tabs>
    </div>
  );
};
