import './style.css';
import { Text } from '@/ui/components/elements/Text';

export interface Props {
  text: string;
}

export const ParagraphIntro = (props: Props) => {
  return <p className="intro">{props.text}</p>;
};
