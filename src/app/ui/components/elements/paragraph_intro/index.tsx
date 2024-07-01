import style from './style.module.css';

export interface Props {
  text: string;
}

export const ParagraphIntro = (props: Props) => {
  return <p className={style.intro}>{props.text}</p>;
};
