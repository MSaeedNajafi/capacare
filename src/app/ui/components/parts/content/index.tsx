import './style.css';
import Intro from '@/ui/components/elements/paragraph_intro';
import RichP from '@/ui/components/elements/paragraph_rich';
import Image from '@/ui/components/elements/image';
import Title from '@/ui/components/elements/title'; // Import the Title component

export interface Props {
  title?: string;
  description?: string;
  content?: string;
  imageURL?: string;
}

export default (props: Props) => {
  return (
    <article>
      {props.title ? <Title level={2} text={props.title} /> : ''}
      {props.imageURL ? <Image url={props.imageURL} text="alternative text for image" /> : ''}
      {props.description ? <Intro text={props.description} /> : ''}
      {props.content ? <RichP text={props.content} /> : ''}
    </article>
  );
}
