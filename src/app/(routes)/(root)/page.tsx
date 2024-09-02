'use client';

import { Content } from '@/ui/components/parts/content';
import { Hero } from '@/ui/components/parts/hero-section';
import { Divider } from '@nextui-org/react';
import { Text } from '@/ui/components/elements/Text';
import { FaHeart, FaAngleRight } from 'react-icons/fa6';
import { FaInfoCircle } from 'react-icons/fa';
import { GradientText } from '@/ui/components/parts/GradientText';
import Button from '@/ui/components/elements/Button';
import DonateButton from '@/ui/components/parts/DonateButton';

interface ContentProps {
  id: string;
  title: string;
  description: string;
  imageURL: string;
  content?: string;
}

export default function Home() {
  const contentarray: ContentProps[] = [
    {
      id: 'A1',
      title: 'Cats Are The Royals',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse eleifend eu ligula nec feugiat. Proin efficitur sed purus sed fringilla. Ut sit amet sollicitudin leo. Sed libero metus, porta sed varius sit amet, eleifend a ex. Proin elementum vel elit id auctor. In sagittis commodo lorem eu condimentum. Cras turpis ante, elementum et finibus id, volutpat non ante.',
      imageURL:
        'https://cdn.britannica.com/34/235834-004-A701AB85/two-different-breeds-of-cats-side-by-side-outdoors-in-the-garden.jpg?s=1500x700&q=85',
      content:
        'Duis scelerisque euismod ipsum <a href="#">vitae</a> aliquam. Aliquam lacus felis, fermentum nec mollis aliquet, ullamcorper rhoncus nibh. Nam id lacinia libero. Etiam interdum mollis ornare. Nunc aliquam risus varius tristique congue. Interdum et malesuada fames ac ante ipsum primis in faucibus. Cras in luctus lectus. Nunc sapien nulla, aliquam vel tortor at, rhoncus convallis mauris. Mauris sit amet porttitor neque, at rutrum nulla. Aliquam dapibus eros eget mauris eleifend, in viverra mauris pellentesque. Etiam faucibus dolor non fringilla mollis. Curabitur vestibulum ipsum ut turpis pulvinar, non rutrum eros ultrices.',
    },
    {
      id: 'B2',
      title: 'Dogs Are The Loyals',
      description:
        'In ut nunc tristique, consectetur erat id, tincidunt mauris. Pellentesque efficitur ex a vehicula semper. Nullam auctor sed dui quis mattis. ',
      imageURL: 'https://cdn.britannica.com/74/252374-004-4EFDE7CC/dog-breed-height-comparison.jpg?s=1500x700&q=85',
      content:
        'Donec sed tristique lacus. Integer vitae suscipit nunc. Pellentesque porttitor leo ex, a pretium est feugiat nec. Nullam lectus augue, vestibulum id aliquam ac, posuere vel dui. Aliquam vestibulum consequat dignissim. Fusce tincidunt mollis risus, quis porta dui mollis id. Etiam consectetur elementum nisl sed mollis. Aenean at magna sed sem suscipit porttitor in eu metus. Morbi in est quis dolor aliquam pharetra. Quisque tristique arcu nec ornare consectetur. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Duis in auctor nisi, luctus tempus turpis. Donec consectetur pharetra tellus, nec pulvinar justo rhoncus quis. Donec eu felis feugiat, posuere enim id, scelerisque est. Proin sit amet purus sem. Proin neque elit, posuere et ante et, mattis imperdiet arcu.',
    },
  ];

  return (
    <div>
      <Text variant="h1">Home Page</Text>
      <Divider className="horizontal" />
      <Content contentProps={contentarray} />
      <Divider className="horizontal" />
      <Hero contentProps={contentarray} />
      <Divider className="horizontal" />

      <div>
        <Text variant="h1">H1 Header</Text>
        <Text variant="h2">H2 Header</Text>
        <Text variant="h3">H3 Header</Text>
        <Text variant="h4">H4 Header</Text>
        <Text variant="h5">H5 Header</Text>
        <Text variant="h6">H6 Header</Text>

        <Text>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse eleifend eu ligula nec feugiat. Proin efficitur sed purus sed
          fringilla. Ut sit amet sollicitudin leo. Sed libero metus, porta sed varius sit amet, eleifend a ex. Proin elementum vel elit id auctor. In
          sagittis commodo lorem eu condimentum. Cras turpis ante, elementum et finibus id, volutpat non ante.
        </Text>

        <Text variant="subText">Subtitle Text</Text>

        <Text variant="btnText">Button Text</Text>

        <GradientText variant="h1" gradientColors={['green', '#1e90ff']}>
          H1 - Gradient Header
        </GradientText>
        <br />
        <GradientText variant="h2" gradientColors={['#ff7f50', '#1e90ff']}>
          H2 - This is a test text with gradient.
        </GradientText>
        <br />
        <GradientText variant="h3" gradientColors={['#1e90ff', '#ff7f50']}>
          H3 - I am an example of longer header.
        </GradientText>
        <br />
        <GradientText variant="h4" gradientColors={['blue', 'tomato']}>
          H4 - I am an example of longer text 2.
        </GradientText>
        <br />
        <GradientText variant="h5" gradientColors={['red', 'blue']}>
          H5 - Capacera
        </GradientText>
        <br />
        <GradientText variant="h6" gradientColors={['red', 'blue']}>
          H6 - Our Sponsors
        </GradientText>
        <br />

        <GradientText gradientColors={['red', '#1e90ff']} variant="subText">
          subText - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse eleifend eu ligula nec feugiat. Proin efficitur sed purus sed
          fringilla.
        </GradientText>

        <GradientText gradientColors={['red', '#1e90ff']}>
          p - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse eleifend eu ligula nec feugiat. Proin efficitur sed purus sed
          fringilla.
        </GradientText>
        <br />
      </div>

      <div style={{ backgroundColor: 'Teal', padding: 20, display: 'flex', gap: 10, justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 5, flexDirection: 'column' }}>
          <div>
            <GradientText variant="h1" gradientColors={['blue', 'red']}>
              Primary
            </GradientText>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm" radius="sm">
                  primary - sm
                </Button>
                <Button color={'primary'} size="md" radius="sm">
                  primary - md
                </Button>
                <Button color={'primary'} size="lg" radius="sm">
                  primary - lg
                </Button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm" radius="sm" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'primary'} size="md" radius="sm" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'primary'} size="lg" radius="sm" isDisabled={true}>
                  disabled
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm">
                  primary - sm
                </Button>

                <Button color={'primary'} size="md">
                  primary - mg
                </Button>

                <Button color={'primary'} size="lg">
                  primary - lg
                </Button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'primary'} size="md" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'primary'} size="lg" isDisabled={true}>
                  disabled
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm" radius="lg">
                  primary - sm
                </Button>

                <Button color={'primary'} size="md" radius="lg">
                  primary - mg
                </Button>

                <Button color={'primary'} size="lg" radius="lg">
                  primary - lg
                </Button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm" radius="lg" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'primary'} size="md" radius="lg" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'primary'} size="lg" radius="lg" isDisabled={true}>
                  disabled
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm" radius="full">
                  primary - sm
                </Button>

                <Button color={'primary'} size="md" radius="full">
                  primary - mg
                </Button>

                <Button color={'primary'} size="lg" radius="full">
                  primary - lg
                </Button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm" radius="full" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'primary'} size="md" radius="full" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'primary'} size="lg" radius="full" isDisabled={true}>
                  disabled
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm" radius="none">
                  primary - sm
                </Button>

                <Button color={'primary'} size="md" radius="none">
                  primary - mg
                </Button>

                <Button color={'primary'} size="lg" radius="none">
                  primary - lg
                </Button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm" radius="none" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'primary'} size="md" radius="none" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'primary'} size="lg" radius="none" isDisabled={true}>
                  disabled
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 5, flexDirection: 'column' }}>
          <div>
            <GradientText variant="h1" gradientColors={['blue', 'red']}>
              Secondary
            </GradientText>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'secondary'} size="sm" radius="sm">
                  secondary - sm
                </Button>
                <Button color={'secondary'} size="md" radius="sm">
                  secondary - md
                </Button>
                <Button color={'secondary'} size="lg" radius="sm">
                  secondary - lg
                </Button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'secondary'} size="sm" radius="sm" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'secondary'} size="md" radius="sm" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'secondary'} size="lg" radius="sm" isDisabled={true}>
                  disabled
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'secondary'} size="sm">
                  secondary - sm
                </Button>

                <Button color={'secondary'} size="md">
                  secondary - mg
                </Button>

                <Button color={'secondary'} size="lg">
                  secondary - lg
                </Button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'secondary'} size="sm" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'secondary'} size="md" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'secondary'} size="lg" isDisabled={true}>
                  disabled
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'secondary'} size="sm" radius="lg">
                  secondary - sm
                </Button>

                <Button color={'secondary'} size="md" radius="lg">
                  secondary - mg
                </Button>

                <Button color={'secondary'} size="lg" radius="lg">
                  secondary - lg
                </Button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'secondary'} size="sm" radius="lg" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'secondary'} size="md" radius="lg" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'secondary'} size="lg" radius="lg" isDisabled={true}>
                  disabled
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'secondary'} size="sm" radius="full">
                  secondary - sm
                </Button>

                <Button color={'secondary'} size="md" radius="full">
                  secondary - mg
                </Button>

                <Button color={'secondary'} size="lg" radius="full">
                  secondary - lg
                </Button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'secondary'} size="sm" radius="full" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'secondary'} size="md" radius="full" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'secondary'} size="lg" radius="full" isDisabled={true}>
                  disabled
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'secondary'} size="sm" radius="none">
                  secondary - sm
                </Button>

                <Button color={'secondary'} size="md" radius="none">
                  secondary - mg
                </Button>

                <Button color={'secondary'} size="lg" radius="none">
                  secondary - lg
                </Button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'secondary'} size="sm" radius="none" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'secondary'} size="md" radius="none" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'secondary'} size="lg" radius="none" isDisabled={true}>
                  disabled
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 5, flexDirection: 'column' }}>
          <div>
            <GradientText variant="h1" gradientColors={['blue', 'red']}>
              Tertiary
            </GradientText>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'tertiary'} size="sm" radius="sm">
                  tertiary - sm
                </Button>
                <Button color={'tertiary'} size="md" radius="sm">
                  tertiary - md
                </Button>
                <Button color={'tertiary'} size="lg" radius="sm">
                  tertiary - lg
                </Button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'tertiary'} size="sm" radius="sm" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'tertiary'} size="md" radius="sm" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'tertiary'} size="lg" radius="sm" isDisabled={true}>
                  disabled
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'tertiary'} size="sm">
                  tertiary - sm
                </Button>

                <Button color={'tertiary'} size="md">
                  tertiary - mg
                </Button>

                <Button color={'tertiary'} size="lg">
                  tertiary - lg
                </Button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'tertiary'} size="sm" isDisabled={true}>
                  tertiary
                </Button>

                <Button color={'tertiary'} size="md" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'tertiary'} size="lg" isDisabled={true}>
                  disabled
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'tertiary'} size="sm" radius="lg">
                  tertiary - sm
                </Button>

                <Button color={'tertiary'} size="md" radius="lg">
                  tertiary - mg
                </Button>

                <Button color={'tertiary'} size="lg" radius="lg">
                  tertiary - lg
                </Button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'tertiary'} size="sm" radius="lg" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'tertiary'} size="md" radius="lg" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'tertiary'} size="lg" radius="lg" isDisabled={true}>
                  disabled
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'tertiary'} size="sm" radius="full">
                  tertiary - sm
                </Button>

                <Button color={'tertiary'} size="md" radius="full">
                  tertiary - mg
                </Button>

                <Button color={'tertiary'} size="lg" radius="full">
                  tertiary - lg
                </Button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'tertiary'} size="sm" radius="full" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'tertiary'} size="md" radius="full" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'tertiary'} size="lg" radius="full" isDisabled={true}>
                  disabled
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'tertiary'} size="sm" radius="none">
                  tertiary - sm
                </Button>

                <Button color={'tertiary'} size="md" radius="none">
                  tertiary - mg
                </Button>

                <Button color={'tertiary'} size="lg" radius="none">
                  tertiary - lg
                </Button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'tertiary'} size="sm" radius="none" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'tertiary'} size="md" radius="none" isDisabled={true}>
                  disabled
                </Button>

                <Button color={'tertiary'} size="lg" radius="none" isDisabled={true}>
                  disabled
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ backgroundColor: 'tomato', padding: 20, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <Button color="primary" size="lg" radius="sm" isIconOnly={false} startContent={false} endContent={true} endContentIcon={<FaInfoCircle />}>
          What we do
        </Button>
        <Button color="secondary" size="lg" radius="sm" isIconOnly={false} startContent={false} endContent={true} endContentIcon={<FaAngleRight />}>
          What we do
        </Button>
        <Button color="tertiary" size="lg" radius="sm" isIconOnly={false} startContent={false} endContent={true} endContentIcon={<FaAngleRight />}>
          What we do
        </Button>
        <Button color="primary" size="sm" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaHeart />
        </Button>
        <Button color="primary" size="md" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaHeart />
        </Button>
        <Button color="primary" size="lg" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaHeart />
        </Button>
        <Button color="secondary" size="sm" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaAngleRight />
        </Button>
        <Button color="secondary" size="md" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaAngleRight />
        </Button>
        <Button color="secondary" size="lg" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaAngleRight />
        </Button>
        <Button color="tertiary" size="sm" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaAngleRight />
        </Button>
        <Button color="tertiary" size="md" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaAngleRight />
        </Button>
        <Button color="tertiary" size="lg" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaAngleRight />
        </Button>
        <Button color="secondary" size="lg" radius="sm" isIconOnly={false} startContent={true} endContent={false} startContentIcon={<FaAngleRight />}>
          What we do
        </Button>
        <Button color="primary" size="sm" radius="sm" isLoading={true}>
          Loading....
        </Button>
        <Button color="primary" size="md" radius="sm" isLoading={true}>
          Loading....
        </Button>
        <Button color="primary" size="lg" radius="sm" isLoading={true}>
          Loading....
        </Button>
        <Button color="primary" size="lg" radius="none" isLoading={true}>
          Loading....
        </Button>
        <Button color="primary" size="lg" radius="full" isLoading={true}>
          Loading....
        </Button>
        <Button color="secondary" size="md" radius="sm" isLoading={true}>
          Loading....
        </Button>
        <Button color="tertiary" size="md" radius="sm" isLoading={true}>
          Loading....
        </Button>
        <Button className={'rounded-none bg-blue-400 text-black'}>Custom Button</Button>
        <Button
          isDisabled={true}
          className={'rounded-none  bg-disabledButtonBg text-customTextColor hover:bg-disabledButtonBg hover:text-customTextColor'}
        >
          Disabled Custom Button
        </Button>
        <Button color="tertiary" size="lg" radius="sm" isIconOnly={true} startContent={false} endContent={false} isDisabled>
          <FaAngleRight />
        </Button>
        <Button color="tertiary" size="lg" radius="sm" isIconOnly={true} startContent={false} endContent={false} isLoading>
          <FaAngleRight />
        </Button>
        <DonateButton size="lg" />
        <DonateButton size="md" />
        <DonateButton size="sm" />
        <DonateButton size="md" radius="full" />
      </div>
    </div>
  );
}
