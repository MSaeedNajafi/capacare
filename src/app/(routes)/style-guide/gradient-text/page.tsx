import { Text } from '@/ui/components/elements/Text';
import { GradientText } from '@/ui/components/parts/GradientText';
import React from 'react';

export default function page() {
  return (
    <div>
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
    </div>
  );
}
