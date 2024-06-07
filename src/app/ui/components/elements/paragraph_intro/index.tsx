import './style.css';
export interface Props {
  text: string;
}

export default (props: Props) => {
  return <p className="intro">{props.text}</p>;
}
