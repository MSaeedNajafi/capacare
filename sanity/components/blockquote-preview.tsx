import '@/styles/tailwind.scss';
import { Text } from '@/components/common/text';
import { BlockStyleProps } from 'sanity';

export const BlockquotePreview = (props: BlockStyleProps) => {
  return (
    <Text className="text-foreground" variant="blockquote">
      {props.children}
    </Text>
  );
};
