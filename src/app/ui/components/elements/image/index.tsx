import style from './style.module.css';
export interface Props {
  url: string;
  text: string;
  styleType?: 'full' | 'left' | 'right';
}

export const Image = (props: Props) => {
  return <img className={style[props.styleType || 'full']} src={props.url} alt={props.text} title={props.text} aria-label={props.text} />;
};
