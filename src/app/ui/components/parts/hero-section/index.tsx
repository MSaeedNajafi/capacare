'use client';
import style from './style.module.css';
import { TabsComponent } from '@/ui/components/elements/tabs'; // Adjust path as necessary
import { Text } from '@/ui/components/elements/Text';
import { Carousel } from '@/components/elements/carousel/Carousel';

export interface ContentProps {
  id: string;
  title: string;
  description: string;
  imageURL: string;
  content?: string;
}

export const Hero: React.FC<{ contentProps: ContentProps[] }> = ({ contentProps }) => {
  const renderTabContent = (item: ContentProps) => (
    <>
      <Text variant="h4" className={style.title}>
        {item.title}
      </Text>
      <Text className={style.intro}>{item.description}</Text>
      <img className={style.image} src={item.imageURL} title={item.description} alt={item.description} />
    </>
  );
  return (
    <div className={style.herowrapper}>
      <b>Hero section</b>

      <TabsComponent items={contentProps} orientation="end" tabContent={renderTabContent} tabClassName={style.herocard} />
    </div>
  );
};
