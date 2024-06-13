import './style.css';
import { ParagraphIntro } from '@/ui/components/elements/paragraph_intro';
import { ParagraphRich } from '@/ui/components/elements/paragraph_rich';
import { Image } from '@/ui/components/elements/image';
import { Title } from '@/ui/components/elements/title'; // Import the Title component

export interface Props {
  title?: string;
  description?: string;
  content?: string;
  imageURL?: string;
}

export const Content = (props: Props) => {
  return (
    <article>
      {props.title ? <Title level={2} text={props.title} /> : ''}
      {props.imageURL ? <Image url={props.imageURL} text="alternative text for image" /> : ''}
      {props.description ? <ParagraphIntro text={props.description} /> : ''}
      {props.content ? <ParagraphRich text={props.content} /> : ''}
    </article>
  );
};
