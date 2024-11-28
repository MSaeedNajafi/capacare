import '@/styles/tailwind.scss';
import { BlockStyleProps } from 'sanity';

export const ContentWrapperPreview = (props: BlockStyleProps) => {
  return <div className={'bg-danger'}>{props.children}</div>;
};
