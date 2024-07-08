'use client';
import { Tabs, Tab, Card, CardBody } from '@nextui-org/react';
import style from './style.module.css';
import { ParagraphIntro } from '@/ui/components/elements/paragraph_intro';
// import { Image } from '@/ui/components/elements/image';
import { Title } from '@/ui/components/elements/title';

export interface ContentProps {
  id: string;
  title: string;
  description: string;
  imageURL: string;
  content?: string;
}

export const Hero: React.FC<{ contentProps: ContentProps[] }> = ({ contentProps }) => {
  return (
    <div className={style.herowrapper}>
      {/* TODO: making the tabs a seperate elements-component */}
      <Tabs size="lg" radius="none" className={style.herotabs} aria-label="Dynamic tabs" items={contentProps} placement="end">
        {(item) => (
          <Tab key={item.id} title={item.title} className={style.herocard}>
            <Card radius="none">
              <CardBody>
                <Title classnames={style.title} text={item.title} level={2} />
                <ParagraphIntro classnames={style.intro} text={item.description} />
                <img className={style.image} src={item.imageURL} title={item.description} alt={item.description} />
              </CardBody>
            </Card>
          </Tab>
        )}
      </Tabs>
    </div>
  );
};
