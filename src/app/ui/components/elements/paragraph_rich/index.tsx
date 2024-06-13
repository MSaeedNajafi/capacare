import './style.css';
export interface Props {
  text: string;
}

export const ParagraphRich = (props: Props) => {
  return <p className="rich" dangerouslySetInnerHTML={{ __html: props.text }}></p>;
};
