import style from './style.module.scss';

export interface Props {
  text: string;
  classnames?: string;
}

export const ParagraphIntro = (props: Props) => {
  return <p className={style.intro + (props.classnames ? ' ' + props.classnames : '')}>{props.text}</p>;
};
