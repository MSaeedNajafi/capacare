import { Content } from '@/ui/components/parts/content';
import Image from 'next/image';
import { Button } from '@nextui-org/react';

export default function Home() {
  return (
    <div>
      <Button color="primary">Button</Button>
      <Content
        title="Cats Rule The World"
        description="
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse eleifend eu ligula nec feugiat. Proin efficitur sed purus sed fringilla.
        Ut sit amet sollicitudin leo. Sed libero metus, porta sed varius sit amet, eleifend a ex. Proin elementum vel elit id auctor. In sagittis
        commodo lorem eu condimentum. Cras turpis ante, elementum et finibus id, volutpat non ante. Proin ultrices bibendum ullamcorper.
  "
        content="<i>Italic? Duis scelerisque</i> euismod ipsum vitae aliquam. Aliquam lacus felis, fermentum nec mollis aliquet, ullamcorper rhoncus nibh. Nam id lacinia
  libero. Etiam interdum mollis ornare. Nunc aliquam risus varius tristique congue. Interdum et malesuada fames ac ante ipsum primis in
  faucibus. Cras in luctus lectus. Nunc sapien nulla, aliquam vel tortor at, rhoncus convallis mauris. Mauris sit amet porttitor neque, at
  rutrum nulla. Aliquam dapibus eros eget mauris eleifend, in viverra mauris pellentesque. Etiam faucibus dolor non fringilla mollis. Curabitur
  vestibulum ipsum ut turpis pulvinar, non rutrum eros ultrices."
        imageURL="https://cdn.britannica.com/34/235834-004-A701AB85/two-different-breeds-of-cats-side-by-side-outdoors-in-the-garden.jpg?s=1500x700&q=85"
      />
    </div>
  );
}
