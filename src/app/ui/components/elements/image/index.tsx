import './style.css';
export interface Props {
  url: string;
  text: string;
  style?: 'full' | 'left' | 'right';
}

export const Image = (props: Props) => {
  return <img className={props.style || 'full'} src={props.url} alt={props.text} title={props.text} aria-label={props.text} />;
};
