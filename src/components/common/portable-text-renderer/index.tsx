import { PortableText, type PortableTextBlock } from '@portabletext/react';

type PortableTextRendererProps = {
  value: PortableTextBlock[];
  className?: string;
};

export const PortableTextRenderer = ({ value, className }: PortableTextRendererProps) => {
  return <PortableText value={value} />;
};
