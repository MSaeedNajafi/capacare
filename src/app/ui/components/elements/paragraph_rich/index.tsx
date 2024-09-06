import style from './style.module.scss';
export interface Props {
  text: string;
}

export const ParagraphRich = (props: Props) => {
  // return <p className="rich" dangerouslySetInnerHTML={{ __html: props.text }}></p>;
  return <div className={style.rich} dangerouslySetInnerHTML={{ __html: props.text }}></div>;
};
