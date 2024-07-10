'use client';
import { Tabs, Tab, Card, CardBody } from '@nextui-org/react';
import style from './style.module.css';
import { Text } from '@/ui/components/elements/Text';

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
                <Text variant="h2" additionalClasses={style.title}>
                  {item.title}
                </Text>
                <Text variant="body2" additionalClasses={style.paragraph}>
                  {item.description}
                </Text>
                <img className={style.image} src={item.imageURL} title={item.description} alt={item.description} />
              </CardBody>
            </Card>
          </Tab>
        )}
      </Tabs>
    </div>
  );
};
