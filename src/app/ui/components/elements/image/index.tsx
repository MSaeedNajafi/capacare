import './style.css';
export interface Props {
  url: string;
  text: string;
  style?: 'full' | 'left' | 'right';
}

export default (props: Props) => {
  return <img className={props.style || 'full'} src={props.url} alt={props.text} title={props.text} aria-label={props.text} />;
}
