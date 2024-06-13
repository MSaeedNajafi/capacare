import './style.css';
export interface Props {
  text: string;
}

export const ParagraphIntro = (props: Props) => {
  return <p className="intro">{props.text}</p>;
};
