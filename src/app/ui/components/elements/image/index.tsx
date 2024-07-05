import style from './style.module.css';
import { Image as Img } from '@nextui-org/image';

export interface Props {
  url: string;
  text: string;
  styleType?: 'full' | 'left' | 'right';
  height?: number | undefined;
  width?: number | undefined;
}

export const Image = (props: Props) => {
  return (
    <Img
      className={style[props.styleType || 'full']}
      src={props.url}
      alt={props.text}
      aria-label={props.text}
      width={props.width ?? undefined}
      height={props.height ?? undefined}
    />
  );
};
