import style from './style.module.scss';
import { Image as Img } from '@nextui-org/react';
export interface Props {
  url: string;
  text: string;
  styleType?: 'full' | 'left' | 'right';
  classes: string;
}
export const Image = (props: Props) => {
  return (
    <Img
      className={style[props.styleType || 'full'] + (props.classes ? ' ' + props.classes : '')}
      src={props.url}
      alt={props.text}
      title={props.text}
      aria-label={props.text}
    />
  );
};
