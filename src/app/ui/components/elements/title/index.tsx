import style from './style.module.scss';

export interface Props {
  text: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  classnames?: string;
}

export function Title(props: Props) {
  const { text, level, classnames } = props;
  const H = `h${level || 1}` as keyof JSX.IntrinsicElements; // Determine the element type dynamically

  return <H className={style.h + (classnames ? ' ' + classnames : '')}>{text}</H>; // Use JSX syntax to create the element dynamically
}
