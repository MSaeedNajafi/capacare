import { GradientText } from '@/components/common/gradient-text';
import { FaInfoCircle } from 'react-icons/fa';
import { FaAngleRight, FaHeart } from 'react-icons/fa6';
import { Button } from '@/components/common/button';
import { Text } from '@/components/common/text';

export default function Page() {
  return (
    <div>
      <div style={{ backgroundColor: 'Teal', padding: 20, display: 'flex', gap: 10, justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 5, flexDirection: 'column' }}>
          <div>
            <GradientText variant="h1" gradientColors={['blue', 'red']}>
              Primary
            </GradientText>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm" radius="none">
                  primary
                </Button>

                <Button color={'primary'} size="md" radius="none">
                  primary
                </Button>

                <Button color={'primary'} size="lg" radius="none">
                  primary
                </Button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm" radius="sm">
                  primary
                </Button>
                <Button color={'primary'} size="md" radius="sm">
                  primary
                </Button>
                <Button color={'primary'} size="lg" radius="sm">
                  primary
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm">
                  primary
                </Button>

                <Button color={'primary'} size="md">
                  primary
                </Button>

                <Button color={'primary'} size="lg">
                  primary
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm" radius="lg">
                  primary
                </Button>

                <Button color={'primary'} size="md" radius="lg">
                  primary
                </Button>

                <Button color={'primary'} size="lg" radius="lg">
                  primary
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm" radius="full">
                  primary
                </Button>

                <Button color={'primary'} size="md" radius="full">
                  primary
                </Button>

                <Button color={'primary'} size="lg" radius="full">
                  primary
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'secondary'} size="sm" radius="none">
                  secondary
                </Button>

                <Button color={'secondary'} size="md" radius="none">
                  secondary
                </Button>

                <Button color={'secondary'} size="lg" radius="none">
                  secondary
                </Button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'secondary'} size="sm" radius="sm">
                  secondary
                </Button>
                <Button color={'secondary'} size="md" radius="sm">
                  secondary
                </Button>
                <Button color={'secondary'} size="lg" radius="sm">
                  secondary
                </Button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'secondary'} size="sm">
                  secondary
                </Button>

                <Button color={'secondary'} size="md">
                  secondary
                </Button>

                <Button color={'secondary'} size="lg">
                  secondary
                </Button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'secondary'} size="sm" radius="lg">
                  secondary
                </Button>

                <Button color={'secondary'} size="md" radius="lg">
                  secondary
                </Button>

                <Button color={'secondary'} size="lg" radius="lg">
                  secondary
                </Button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'secondary'} size="sm" radius="full">
                  secondary
                </Button>

                <Button color={'secondary'} size="md" radius="full">
                  secondary
                </Button>

                <Button color={'secondary'} size="lg" radius="full">
                  secondary
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 5, flexDirection: 'column' }}>
          <div>
            <GradientText variant="h1" gradientColors={['blue', 'red']}>
              Success
            </GradientText>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'success'} size="sm" radius="none">
                  success
                </Button>

                <Button color={'success'} size="md" radius="none">
                  success
                </Button>

                <Button color={'success'} size="lg" radius="none">
                  success
                </Button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'success'} size="sm" radius="sm">
                  success
                </Button>
                <Button color={'success'} size="md" radius="sm">
                  success
                </Button>
                <Button color={'success'} size="lg" radius="sm">
                  success
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'success'} size="sm">
                  success
                </Button>

                <Button color={'success'} size="md">
                  success
                </Button>

                <Button color={'success'} size="lg">
                  success
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'success'} size="sm" radius="lg">
                  success
                </Button>

                <Button color={'success'} size="md" radius="lg">
                  success
                </Button>

                <Button color={'success'} size="lg" radius="lg">
                  success
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'success'} size="sm" radius="full">
                  success
                </Button>

                <Button color={'success'} size="md" radius="full">
                  success
                </Button>

                <Button color={'success'} size="lg" radius="full">
                  success
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 5, flexDirection: 'column' }}>
          <div>
            <GradientText variant="h1" gradientColors={['blue', 'red']}>
              Disabled
            </GradientText>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'primary'} size="sm" radius="none" disabled={true}>
                  disabled
                </Button>

                <Button color={'primary'} size="md" radius="none" disabled={true}>
                  disabled
                </Button>

                <Button color={'primary'} size="lg" radius="none" disabled={true}>
                  disabled
                </Button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
              <Button color={'primary'} size="sm" disabled={true} radius="sm">
                disabled
              </Button>

              <Button color={'primary'} size="md" disabled={true} radius="sm">
                disabled
              </Button>

              <Button color={'primary'} size="lg" disabled={true} radius="sm">
                disabled
              </Button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
              <Button color={'primary'} size="sm" disabled={true}>
                disabled
              </Button>

              <Button color={'primary'} size="md" disabled={true}>
                disabled
              </Button>

              <Button color={'primary'} size="lg" disabled={true}>
                disabled
              </Button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
              <Button color={'primary'} size="sm" radius="lg" disabled={true}>
                disabled
              </Button>

              <Button color={'primary'} size="md" radius="lg" disabled={true}>
                disabled
              </Button>

              <Button color={'primary'} size="lg" radius="lg" disabled={true}>
                disabled
              </Button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
              <Button color={'primary'} size="sm" radius="full" disabled={true}>
                disabled
              </Button>

              <Button color={'primary'} size="md" radius="full" disabled={true}>
                disabled
              </Button>

              <Button color={'primary'} size="lg" radius="full" disabled={true}>
                disabled
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div style={{ backgroundColor: 'tomato', padding: 20, display: 'flex', gap: 10, flexWrap: 'wrap', flexDirection: 'column', marginBottom: 40 }}>
        <div>
          <Text variant="h3">Button with icon</Text>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', flexDirection: 'row' }}>
            <Button color="primary" size="lg" radius="sm" isIconOnly={false} endContentIcon={<FaInfoCircle />}>
              What we do
            </Button>
            <Button color="secondary" size="lg" radius="sm" isIconOnly={false} endContentIcon={<FaAngleRight />}>
              What we do
            </Button>
            <Button color="success" size="lg" radius="sm" isIconOnly={false} endContentIcon={<FaAngleRight />}>
              What we do
            </Button>
            <Button color="secondary" size="lg" radius="sm" isIconOnly={false} startContentIcon={<FaAngleRight />}>
              What we do
            </Button>

            <Button color="success" size="lg" radius="sm" isIconOnly={false} startContentIcon={<FaAngleRight />}>
              What we do
            </Button>

            <Button size="lg" radius="sm" isIconOnly={false} startContentIcon={<FaInfoCircle />}>
              What we do
            </Button>
          </div>
        </div>

        <div>
          <Text variant="h3">Loading button</Text>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', flexDirection: 'row' }}>
            <Button color="primary" size="sm" radius="sm" isLoading>
              Loading....
            </Button>
            <Button color="primary" size="md" radius="sm" isLoading>
              Loading....
            </Button>
            <Button color="primary" size="lg" radius="sm" isLoading>
              Loading....
            </Button>
            <Button color="secondary" size="sm" radius="sm" isLoading>
              Loading....
            </Button>
            <Button color="secondary" size="md" radius="sm" isLoading>
              Loading....
            </Button>
            <Button color="secondary" size="lg" radius="sm" isLoading>
              Loading....
            </Button>
            <Button color="success" size="sm" radius="sm" isLoading>
              Loading....
            </Button>
            <Button color="success" size="md" radius="sm" isLoading>
              Loading....
            </Button>
            <Button color="success" size="lg" radius="sm" isLoading>
              Loading....
            </Button>
            <Button color="success" size="lg" radius="full" disabled isLoading>
              Loading....
            </Button>

            <Button className={'rounded-none bg-warning-300 text-black shadow-lg hover:bg-warning-300 '} isLoading>
              Custom Loading button ...
            </Button>
          </div>
        </div>

        <div>
          <Text variant="h3">Icon button</Text>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', flexDirection: 'row' }}>
            <Button color="success" iconSize="sm" radius="sm" isIconOnly={true} disabled>
              <FaAngleRight />
            </Button>

            <Button color="success" iconSize="md" radius="sm" isIconOnly={true} disabled>
              <FaAngleRight />
            </Button>

            <Button color="success" iconSize="lg" radius="sm" isIconOnly={true} disabled>
              <FaAngleRight />
            </Button>

            <Button color="primary" iconSize="sm" radius="sm" isIconOnly={true}>
              <FaHeart />
            </Button>
            <Button color="primary" iconSize="md" radius="sm" isIconOnly={true}>
              <FaHeart />
            </Button>
            <Button color="primary" iconSize="lg" radius="sm" isIconOnly={true}>
              <FaHeart />
            </Button>
            <Button color="secondary" iconSize="sm" radius="sm" isIconOnly={true}>
              <FaAngleRight />
            </Button>
            <Button color="secondary" iconSize="md" radius="sm" isIconOnly={true}>
              <FaAngleRight />
            </Button>
            <Button color="secondary" iconSize="lg" radius="sm" isIconOnly={true}>
              <FaAngleRight />
            </Button>
            <Button color="success" iconSize="sm" radius="sm" isIconOnly={true}>
              <FaAngleRight />
            </Button>
            <Button color="success" iconSize="md" radius="sm" isIconOnly={true}>
              <FaAngleRight />
            </Button>
            <Button color="success" iconSize="lg" radius="sm" isIconOnly={true}>
              <FaAngleRight />
            </Button>
            <Button color="primary" iconSize="sm" radius="full" isIconOnly>
              <FaHeart />
            </Button>

            <Button color="primary" iconSize="md" radius="full" isIconOnly>
              <FaHeart />
            </Button>

            <Button color="primary" iconSize="lg" radius="full" isIconOnly>
              <FaHeart />
            </Button>

            <Button color="primary" iconSize="sm" radius="full" isIconOnly className={'bg-warning-300 hover:bg-warning-400'}>
              <FaAngleRight />
            </Button>

            <Button color="primary" iconSize="md" radius="full" isIconOnly className={'bg-warning-400  hover:bg-warning-500'}>
              <FaInfoCircle />
            </Button>

            <Button color="primary" iconSize="lg" radius="full" isIconOnly className={'bg-warning-500  hover:bg-primary-100 hover:text-success-200'}>
              <FaHeart />
            </Button>
          </div>

          <div>
            <Text variant="h3">Donate button</Text>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', flexDirection: 'row' }}>
              <Button color="primary" size="sm" isDonateButton endContentIcon={<FaHeart />}>
                Donate me
              </Button>

              <Button color="primary" size="md" isDonateButton endContentIcon={<FaHeart />}>
                Donate me
              </Button>

              <Button color="primary" size="lg" isDonateButton endContentIcon={<FaHeart />}>
                Donate me
              </Button>

              <Button color="primary" iconSize="sm" isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color="primary" iconSize="md" isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color="primary" iconSize="lg" isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color="secondary" iconSize="sm" isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color="secondary" iconSize="md" isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color="secondary" iconSize="lg" isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color="success" iconSize="sm" isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color="success" iconSize="md" isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color="success" iconSize="lg" isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color="success" iconSize="sm" isDonateButton isIconOnly disabled>
                <FaHeart />
              </Button>

              <Button color="success" iconSize="md" isDonateButton isIconOnly disabled>
                <FaHeart />
              </Button>

              <Button color="success" iconSize="lg" isDonateButton isIconOnly disabled>
                <FaHeart />
              </Button>
            </div>
          </div>
        </div>

        <div>
          <Text variant="h3">Custom button</Text>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', flexDirection: 'row' }}>
            <Button className={'rounded-lg bg-success-500  text-success-900 shadow-lg hover:bg-success-700 hover:text-warning-50'}>
              Custom Button
            </Button>
            <Button disabled={true} className={'rounded-none bg-danger-50  text-default-700 shadow-lg hover:bg-danger-50 hover:text-default-700'}>
              Disabled Custom Button
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
