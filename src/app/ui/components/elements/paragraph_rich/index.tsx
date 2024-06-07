import './style.css';
export interface Props {
  text: string;
}

export default (props: Props) => {
  return <p className="rich" dangerouslySetInnerHTML={{ __html: props.text }}></p>;
}
