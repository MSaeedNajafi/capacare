import { GradientText } from '@/ui/components/parts/GradientText';
import React from 'react';
import { FaInfoCircle } from 'react-icons/fa';
import { FaAngleRight, FaHeart } from 'react-icons/fa6';
import Button from '@/ui/components/elements/Button';

export default function page() {
  return (
    <div>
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
                <Button color={'primary'} size="sm" radius="sm" disabled={true}>
                  disabled
                </Button>

                <Button color={'primary'} size="md" radius="sm" disabled={true}>
                  disabled
                </Button>

                <Button color={'primary'} size="lg" radius="sm" disabled={true}>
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
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 5, flexDirection: 'column' }}>
          <div>
            <GradientText variant="h1" gradientColors={['blue', 'red']}>
              success
            </GradientText>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'success'} size="sm" radius="sm">
                  success - sm
                </Button>
                <Button color={'success'} size="md" radius="sm">
                  success - md
                </Button>
                <Button color={'success'} size="lg" radius="sm">
                  success - lg
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'success'} size="sm">
                  success - sm
                </Button>

                <Button color={'success'} size="md">
                  success - mg
                </Button>

                <Button color={'success'} size="lg">
                  success - lg
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'success'} size="sm" radius="lg">
                  success - sm
                </Button>

                <Button color={'success'} size="md" radius="lg">
                  success - mg
                </Button>

                <Button color={'success'} size="lg" radius="lg">
                  success - lg
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'success'} size="sm" radius="full">
                  success - sm
                </Button>

                <Button color={'success'} size="md" radius="full">
                  success - mg
                </Button>

                <Button color={'success'} size="lg" radius="full">
                  success - lg
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: 5 }}>
                <Button color={'success'} size="sm" radius="none">
                  success - sm
                </Button>

                <Button color={'success'} size="md" radius="none">
                  success - mg
                </Button>

                <Button color={'success'} size="lg" radius="none">
                  success - lg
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
        <Button color="success" size="lg" radius="sm" isIconOnly={false} startContent={false} endContent={true} endContentIcon={<FaAngleRight />}>
          What we do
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

        <Button color="primary" size="lg" radius="full" isLoading={true}>
          Loading....
        </Button>
        <Button color="secondary" size="md" radius="sm" isLoading={true}>
          Loading....
        </Button>
        <Button color="success" size="md" radius="sm" isLoading={true}>
          Loading....
        </Button>
        <Button className={'rounded-none bg-blue-400 text-black shadow-lg hover:bg-blue-700'}>Custom Button</Button>
        <Button
          disabled={true}
          className={'rounded-none  bg-disabledButtonBg text-customTextColor hover:bg-disabledButtonBg hover:text-customTextColor'}
        >
          Disabled Custom Button
        </Button>
        <Button color="success" size="lg" radius="sm" isIconOnly={true} startContent={false} endContent={false} disabled>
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

        <Button color="primary" iconSize="sm" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaHeart />
        </Button>
        <Button color="primary" iconSize="md" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaHeart />
        </Button>
        <Button color="primary" iconSize="lg" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaHeart />
        </Button>
        <Button color="secondary" iconSize="sm" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaAngleRight />
        </Button>
        <Button color="secondary" iconSize="md" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaAngleRight />
        </Button>
        <Button color="secondary" iconSize="lg" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaAngleRight />
        </Button>
        <Button color="success" iconSize="sm" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaAngleRight />
        </Button>
        <Button color="success" iconSize="md" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaAngleRight />
        </Button>
        <Button color="success" iconSize="lg" radius="sm" isIconOnly={true} startContent={false} endContent={false}>
          <FaAngleRight />
        </Button>

        <Button color="primary" isDonateButton endContentIcon={<FaHeart />}>
          Donate me
        </Button>

        <Button color="primary" isDonateButton isIconOnly>
          <FaHeart />
        </Button>

        <Button color="secondary" isDonateButton isIconOnly>
          <FaHeart />
        </Button>

        <Button color="success" isDonateButton isIconOnly>
          <FaHeart />
        </Button>

        <Button color="success" isDonateButton isIconOnly disabled>
          <FaHeart />
        </Button>
      </div>
    </div>
  );
}
