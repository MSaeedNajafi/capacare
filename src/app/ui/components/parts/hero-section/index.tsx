'use client';
import style from './style.module.css';
import { ParagraphIntro } from '@/ui/components/elements/paragraph_intro';
import { Title } from '@/ui/components/elements/title';
import { TabsComponent } from '@/ui/components/elements/tabs'; // Adjust path as necessary
import { Text } from '@/ui/components/elements/Text';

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
      <Text variant="h4" additionalClasses={style.title}>
        {item.title}
      </Text>
      <Text variant="p" additionalClasses={style.intro}>
        {item.description}
      </Text>
      <img className={style.image} src={item.imageURL} title={item.description} alt={item.description} />
    </>
  );
  return (
    <div className={style.herowrapper}>
      <TabsComponent items={contentProps} orientation="end" tabContent={renderTabContent} tabClassName={style.herocard} />
    </div>
  );
};
