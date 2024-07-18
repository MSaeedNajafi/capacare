'use client';
import style from './style.module.css';
import { ParagraphIntro } from '@/ui/components/elements/paragraph_intro';
import { Title } from '@/ui/components/elements/title';
import { TabsComponent } from '@/ui/components/elements/tabs'; // Adjust path as necessary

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
      <Title classnames={style.title} text={item.title} level={2} />
      <ParagraphIntro classnames={style.intro} text={item.description} />
      {/* TODO: This needs to make use of Next JS Image and sanity image url builder */}
      <img className={style.image} src={item.imageURL} title={item.description} alt={item.description} />
    </>
  );
  return (
    <div className={style.herowrapper}>
      <TabsComponent items={contentProps} orientation="end" tabContent={renderTabContent} tabClassName={style.herocard} />
    </div>
  );
};
