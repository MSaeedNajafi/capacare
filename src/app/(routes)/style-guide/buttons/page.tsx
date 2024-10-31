import { GradientText } from '@/components/common/gradient-text';
import { FaInfoCircle } from 'react-icons/fa';
import { FaAngleRight, FaHeart } from 'react-icons/fa6';
import { Button } from '@/components/common/button';
import { Text } from '@/components/common/text';
import { BorderRadius, ComponentSize, CustomColor, IconSize } from '@/lib/utils/design-tokens/design-tokens';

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
                <Button color={CustomColor.Primary} size={ComponentSize.ExtraSmall} radius={BorderRadius.None}>
                  primary
                </Button>

                <Button color={CustomColor.Primary} size={ComponentSize.Small} radius={BorderRadius.None}>
                  primary
                </Button>

                <Button color={CustomColor.Primary} size={ComponentSize.Medium} radius={BorderRadius.None}>
                  primary
                </Button>

                <Button color={CustomColor.Primary} size={ComponentSize.Large} radius={BorderRadius.None}>
                  primary
                </Button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={CustomColor.Primary} size={ComponentSize.ExtraSmall} radius={BorderRadius.Small}>
                  primary
                </Button>
                <Button color={CustomColor.Primary} size={ComponentSize.Small} radius={BorderRadius.Small}>
                  primary
                </Button>
                <Button color={CustomColor.Primary} size={ComponentSize.Medium} radius={BorderRadius.Small}>
                  primary
                </Button>
                <Button color={CustomColor.Primary} size={ComponentSize.Large} radius={BorderRadius.Small}>
                  primary
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={CustomColor.Primary} size={ComponentSize.ExtraSmall}>
                  primary
                </Button>

                <Button color={CustomColor.Primary} size={ComponentSize.Small}>
                  primary
                </Button>

                <Button color={CustomColor.Primary} size={ComponentSize.Medium}>
                  primary
                </Button>

                <Button color={CustomColor.Primary} size={ComponentSize.Large}>
                  primary
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={CustomColor.Primary} size={ComponentSize.ExtraSmall} radius={BorderRadius.Large}>
                  primary
                </Button>

                <Button color={CustomColor.Primary} size={ComponentSize.Small} radius={BorderRadius.Large}>
                  primary
                </Button>

                <Button color={CustomColor.Primary} size={ComponentSize.Medium} radius={BorderRadius.Large}>
                  primary
                </Button>

                <Button color={CustomColor.Primary} size={ComponentSize.Large} radius={BorderRadius.Large}>
                  primary
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={CustomColor.Primary} size={ComponentSize.ExtraSmall} radius={BorderRadius.Full}>
                  primary
                </Button>
                <Button color={CustomColor.Primary} size={ComponentSize.Small} radius={BorderRadius.Full}>
                  primary
                </Button>

                <Button color={CustomColor.Primary} size={ComponentSize.Medium} radius={BorderRadius.Full}>
                  primary
                </Button>

                <Button color={CustomColor.Primary} size={ComponentSize.Large} radius={BorderRadius.Full}>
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
                <Button color={CustomColor.Secondary} size={ComponentSize.ExtraSmall} radius={BorderRadius.None}>
                  primary
                </Button>
                <Button color={CustomColor.Secondary} size={ComponentSize.Small} radius={BorderRadius.None}>
                  secondary
                </Button>

                <Button color={CustomColor.Secondary} size={ComponentSize.Medium} radius={BorderRadius.None}>
                  secondary
                </Button>

                <Button color={CustomColor.Secondary} size={ComponentSize.Large} radius={BorderRadius.None}>
                  secondary
                </Button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={CustomColor.Secondary} size={ComponentSize.ExtraSmall} radius={BorderRadius.Small}>
                  primary
                </Button>
                <Button color={CustomColor.Secondary} size={ComponentSize.Small} radius={BorderRadius.Small}>
                  secondary
                </Button>
                <Button color={CustomColor.Secondary} size={ComponentSize.Medium} radius={BorderRadius.Small}>
                  secondary
                </Button>
                <Button color={CustomColor.Secondary} size={ComponentSize.Large} radius={BorderRadius.Small}>
                  secondary
                </Button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={CustomColor.Secondary} size={ComponentSize.ExtraSmall}>
                  primary
                </Button>
                <Button color={CustomColor.Secondary} size={ComponentSize.Small}>
                  secondary
                </Button>

                <Button color={CustomColor.Secondary} size={ComponentSize.Medium}>
                  secondary
                </Button>

                <Button color={CustomColor.Secondary} size={ComponentSize.Large}>
                  secondary
                </Button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={CustomColor.Secondary} size={ComponentSize.ExtraSmall} radius={BorderRadius.Large}>
                  primary
                </Button>
                <Button color={CustomColor.Secondary} size={ComponentSize.Small} radius={BorderRadius.Large}>
                  secondary
                </Button>

                <Button color={CustomColor.Secondary} size={ComponentSize.Medium} radius={BorderRadius.Large}>
                  secondary
                </Button>

                <Button color={CustomColor.Secondary} size={ComponentSize.Large} radius={BorderRadius.Large}>
                  secondary
                </Button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={CustomColor.Secondary} size={ComponentSize.ExtraSmall} radius={BorderRadius.Full}>
                  primary
                </Button>
                <Button color={CustomColor.Secondary} size={ComponentSize.Small} radius={BorderRadius.Full}>
                  secondary
                </Button>

                <Button color={CustomColor.Secondary} size={ComponentSize.Medium} radius={BorderRadius.Full}>
                  secondary
                </Button>

                <Button color={CustomColor.Secondary} size={ComponentSize.Large} radius={BorderRadius.Full}>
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
                <Button color={CustomColor.Success} size={ComponentSize.ExtraSmall} radius={BorderRadius.None}>
                  primary
                </Button>
                <Button color={CustomColor.Success} size={ComponentSize.Small} radius={BorderRadius.None}>
                  success
                </Button>

                <Button color={CustomColor.Success} size={ComponentSize.Medium} radius={BorderRadius.None}>
                  success
                </Button>

                <Button color={CustomColor.Success} size={ComponentSize.Large} radius={BorderRadius.None}>
                  success
                </Button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={CustomColor.Success} size={ComponentSize.ExtraSmall} radius={BorderRadius.Small}>
                  primary
                </Button>
                <Button color={CustomColor.Success} size={ComponentSize.Small} radius={BorderRadius.Small}>
                  success
                </Button>
                <Button color={CustomColor.Success} size={ComponentSize.Medium} radius={BorderRadius.Small}>
                  success
                </Button>
                <Button color={CustomColor.Success} size={ComponentSize.Large} radius={BorderRadius.Small}>
                  success
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={CustomColor.Success} size={ComponentSize.ExtraSmall}>
                  primary
                </Button>
                <Button color={CustomColor.Success} size={ComponentSize.Small}>
                  success
                </Button>

                <Button color={CustomColor.Success} size={ComponentSize.Medium}>
                  success
                </Button>

                <Button color={CustomColor.Success} size={ComponentSize.Large}>
                  success
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={CustomColor.Success} size={ComponentSize.ExtraSmall} radius={BorderRadius.Large}>
                  primary
                </Button>
                <Button color={CustomColor.Success} size={ComponentSize.Small} radius={BorderRadius.Large}>
                  success
                </Button>

                <Button color={CustomColor.Success} size={ComponentSize.Medium} radius={BorderRadius.Large}>
                  success
                </Button>

                <Button color={CustomColor.Success} size={ComponentSize.Large} radius={BorderRadius.Large}>
                  success
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={CustomColor.Success} size={ComponentSize.ExtraSmall} radius={BorderRadius.Full}>
                  primary
                </Button>
                <Button color={CustomColor.Success} size={ComponentSize.Small} radius={BorderRadius.Full}>
                  success
                </Button>

                <Button color={CustomColor.Success} size={ComponentSize.Medium} radius={BorderRadius.Full}>
                  success
                </Button>

                <Button color={CustomColor.Success} size={ComponentSize.Large} radius={BorderRadius.Full}>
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
                <Button color={CustomColor.Primary} size={ComponentSize.ExtraSmall} radius={BorderRadius.None} disabled={true}>
                  primary
                </Button>
                <Button color={CustomColor.Primary} size={ComponentSize.Small} radius={BorderRadius.None} disabled={true}>
                  disabled
                </Button>

                <Button color={CustomColor.Primary} size={ComponentSize.Medium} radius={BorderRadius.None} disabled={true}>
                  disabled
                </Button>

                <Button color={CustomColor.Primary} size={ComponentSize.Large} radius={BorderRadius.None} disabled={true}>
                  disabled
                </Button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
              <Button color={CustomColor.Primary} size={ComponentSize.ExtraSmall} radius={BorderRadius.Small} disabled={true}>
                primary
              </Button>
              <Button color={CustomColor.Primary} size={ComponentSize.Small} disabled={true} radius={BorderRadius.Small}>
                disabled
              </Button>

              <Button color={CustomColor.Primary} size={ComponentSize.Medium} disabled={true} radius={BorderRadius.Small}>
                disabled
              </Button>

              <Button color={CustomColor.Primary} size={ComponentSize.Large} disabled={true} radius={BorderRadius.Small}>
                disabled
              </Button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
              <Button color={CustomColor.Primary} size={ComponentSize.ExtraSmall} disabled={true}>
                primary
              </Button>
              <Button color={CustomColor.Primary} size={ComponentSize.Small} disabled={true}>
                disabled
              </Button>

              <Button color={CustomColor.Primary} size={ComponentSize.Medium} disabled={true}>
                disabled
              </Button>

              <Button color={CustomColor.Primary} size={ComponentSize.Large} disabled={true}>
                disabled
              </Button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
              <Button color={CustomColor.Primary} size={ComponentSize.ExtraSmall} radius={BorderRadius.Large} disabled={true}>
                primary
              </Button>
              <Button color={CustomColor.Primary} size={ComponentSize.Small} radius={BorderRadius.Large} disabled={true}>
                disabled
              </Button>

              <Button color={CustomColor.Primary} size={ComponentSize.Medium} radius={BorderRadius.Large} disabled={true}>
                disabled
              </Button>

              <Button color={CustomColor.Primary} size={ComponentSize.Large} radius={BorderRadius.Large} disabled={true}>
                disabled
              </Button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
              <Button color={CustomColor.Primary} size={ComponentSize.ExtraSmall} radius={BorderRadius.Full} disabled={true}>
                primary
              </Button>
              <Button color={CustomColor.Primary} size={ComponentSize.Small} radius={BorderRadius.Full} disabled={true}>
                disabled
              </Button>

              <Button color={CustomColor.Primary} size={ComponentSize.Medium} radius={BorderRadius.Full} disabled={true}>
                disabled
              </Button>

              <Button color={CustomColor.Primary} size={ComponentSize.Large} radius={BorderRadius.Full} disabled={true}>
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
            <Button
              color={CustomColor.Primary}
              size={ComponentSize.Large}
              radius={BorderRadius.Small}
              isIconOnly={false}
              endContentIcon={<FaInfoCircle />}
            >
              What we do
            </Button>
            <Button
              color={CustomColor.Secondary}
              size={ComponentSize.Large}
              radius={BorderRadius.Small}
              isIconOnly={false}
              endContentIcon={<FaAngleRight />}
            >
              What we do
            </Button>
            <Button
              color={CustomColor.Success}
              size={ComponentSize.Large}
              radius={BorderRadius.Small}
              isIconOnly={false}
              endContentIcon={<FaAngleRight />}
            >
              What we do
            </Button>
            <Button
              color={CustomColor.Secondary}
              size={ComponentSize.Large}
              radius={BorderRadius.Small}
              isIconOnly={false}
              startContentIcon={<FaAngleRight />}
            >
              What we do
            </Button>

            <Button
              color={CustomColor.Success}
              size={ComponentSize.Large}
              radius={BorderRadius.Small}
              isIconOnly={false}
              startContentIcon={<FaAngleRight />}
            >
              What we do
            </Button>

            <Button size={ComponentSize.Large} radius={BorderRadius.Small} isIconOnly={false} startContentIcon={<FaInfoCircle />}>
              What we do
            </Button>
          </div>
        </div>

        <div>
          <Text variant="h3">Loading button</Text>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', flexDirection: 'row' }}>
            <Button color={CustomColor.Primary} size={ComponentSize.Small} radius={BorderRadius.Small} isLoading>
              Loading....
            </Button>
            <Button color={CustomColor.Primary} size={ComponentSize.Medium} radius={BorderRadius.Small} isLoading>
              Loading....
            </Button>
            <Button color={CustomColor.Primary} size={ComponentSize.Large} radius={BorderRadius.Small} isLoading>
              Loading....
            </Button>
            <Button color={CustomColor.Secondary} size={ComponentSize.Small} radius={BorderRadius.Small} isLoading>
              Loading....
            </Button>
            <Button color={CustomColor.Secondary} size={ComponentSize.Medium} radius={BorderRadius.Small} isLoading>
              Loading....
            </Button>
            <Button color={CustomColor.Secondary} size={ComponentSize.Large} radius={BorderRadius.Small} isLoading>
              Loading....
            </Button>
            <Button color={CustomColor.Success} size={ComponentSize.Small} radius={BorderRadius.Small} isLoading>
              Loading....
            </Button>
            <Button color={CustomColor.Success} size={ComponentSize.Medium} radius={BorderRadius.Small} isLoading>
              Loading....
            </Button>
            <Button color={CustomColor.Success} size={ComponentSize.Large} radius={BorderRadius.Small} isLoading>
              Loading....
            </Button>
            <Button color={CustomColor.Success} size={ComponentSize.Large} radius={BorderRadius.Full} disabled isLoading>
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
            <Button color={CustomColor.Success} iconSize={IconSize.Small} radius={BorderRadius.Small} isIconOnly={true} disabled>
              <FaAngleRight />
            </Button>

            <Button color={CustomColor.Success} iconSize={IconSize.Medium} radius={BorderRadius.Small} isIconOnly={true} disabled>
              <FaAngleRight />
            </Button>

            <Button color={CustomColor.Success} iconSize={IconSize.Large} radius={BorderRadius.Small} isIconOnly={true} disabled>
              <FaAngleRight />
            </Button>

            <Button color={CustomColor.Primary} iconSize={IconSize.Small} radius={BorderRadius.Small} isIconOnly={true}>
              <FaHeart />
            </Button>
            <Button color={CustomColor.Primary} iconSize={IconSize.Medium} radius={BorderRadius.Small} isIconOnly={true}>
              <FaHeart />
            </Button>
            <Button color={CustomColor.Primary} iconSize={IconSize.Large} radius={BorderRadius.Small} isIconOnly={true}>
              <FaHeart />
            </Button>
            <Button color={CustomColor.Secondary} iconSize={IconSize.Small} radius={BorderRadius.Small} isIconOnly={true}>
              <FaAngleRight />
            </Button>
            <Button color={CustomColor.Secondary} iconSize={IconSize.Medium} radius={BorderRadius.Small} isIconOnly={true}>
              <FaAngleRight />
            </Button>
            <Button color={CustomColor.Secondary} iconSize={IconSize.Large} radius={BorderRadius.Small} isIconOnly={true}>
              <FaAngleRight />
            </Button>
            <Button color={CustomColor.Success} iconSize={IconSize.Small} radius={BorderRadius.Small} isIconOnly={true}>
              <FaAngleRight />
            </Button>
            <Button color={CustomColor.Success} iconSize={IconSize.Medium} radius={BorderRadius.Small} isIconOnly={true}>
              <FaAngleRight />
            </Button>
            <Button color={CustomColor.Success} iconSize={IconSize.Large} radius={BorderRadius.Small} isIconOnly={true}>
              <FaAngleRight />
            </Button>
            <Button color={CustomColor.Primary} iconSize={IconSize.Small} radius={BorderRadius.Full} isIconOnly>
              <FaHeart />
            </Button>

            <Button color={CustomColor.Primary} iconSize={IconSize.Medium} radius={BorderRadius.Full} isIconOnly>
              <FaHeart />
            </Button>

            <Button color={CustomColor.Primary} iconSize={IconSize.Large} radius={BorderRadius.Full} isIconOnly>
              <FaHeart />
            </Button>

            <Button
              color={CustomColor.Primary}
              iconSize={IconSize.Small}
              radius={BorderRadius.Full}
              isIconOnly
              className={'bg-warning-300 hover:bg-warning-400'}
            >
              <FaAngleRight />
            </Button>

            <Button
              color={CustomColor.Primary}
              iconSize={IconSize.Medium}
              radius={BorderRadius.Full}
              isIconOnly
              className={'bg-warning-400  hover:bg-warning-500'}
            >
              <FaInfoCircle />
            </Button>

            <Button
              color={CustomColor.Primary}
              iconSize={IconSize.Large}
              radius={BorderRadius.Full}
              isIconOnly
              className={'bg-warning-500  hover:bg-primary-100 hover:text-success-200'}
            >
              <FaHeart />
            </Button>
          </div>

          <div>
            <Text variant="h3">Donate button</Text>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', flexDirection: 'row' }}>
              <Button color={CustomColor.Primary} size={ComponentSize.Small} isDonateButton endContentIcon={<FaHeart />}>
                Donate me
              </Button>

              <Button color={CustomColor.Primary} size={ComponentSize.Medium} isDonateButton endContentIcon={<FaHeart />}>
                Donate me
              </Button>

              <Button color={CustomColor.Primary} size={ComponentSize.Large} isDonateButton endContentIcon={<FaHeart />}>
                Donate me
              </Button>

              <Button color={CustomColor.Primary} iconSize={IconSize.Small} isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color={CustomColor.Primary} iconSize={IconSize.Medium} isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color={CustomColor.Primary} iconSize={IconSize.Large} isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color={CustomColor.Secondary} iconSize={IconSize.Small} isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color={CustomColor.Secondary} iconSize={IconSize.Medium} isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color={CustomColor.Secondary} iconSize={IconSize.Large} isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color={CustomColor.Success} iconSize={IconSize.Small} isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color={CustomColor.Success} iconSize={IconSize.Medium} isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color={CustomColor.Success} iconSize={IconSize.Large} isDonateButton isIconOnly>
                <FaHeart />
              </Button>

              <Button color={CustomColor.Success} iconSize={IconSize.Small} isDonateButton isIconOnly disabled>
                <FaHeart />
              </Button>

              <Button color={CustomColor.Success} iconSize={IconSize.Medium} isDonateButton isIconOnly disabled>
                <FaHeart />
              </Button>

              <Button color={CustomColor.Success} iconSize={IconSize.Large} isDonateButton isIconOnly disabled>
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
