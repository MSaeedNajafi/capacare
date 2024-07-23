import style from './style.module.css';
import { ParagraphIntro } from '@/ui/components/elements/paragraph_intro';
import { ParagraphRich } from '@/ui/components/elements/paragraph_rich';
import { Image } from '@/ui/components/elements/image';
import { Text } from '@/ui/components/elements/Text';

export interface ContentProps {
  title?: string;
  description?: string;
  content?: string;
  imageURL?: string;
}

export const Content: React.FC<{ contentProps: ContentProps[] }> = ({ contentProps }) => {
  return (
    <>
      {contentProps.map((item, index) => (
        <article key={index} className={style.content}>
          {item.title ? <Text variant="h1">{item.title}</Text> : null}
          {/* {item.description ? <ParagraphIntro text={item.description} /> : null} */}
          {item.description && <Text variant="p">{item.description}</Text>}

          {item.imageURL ? <Image classes="" url={item.imageURL} text="alternative text for image" /> : null}
          {item.content ? <ParagraphRich text={item.content} /> : null}
        </article>
      ))}
    </>
  );
};
