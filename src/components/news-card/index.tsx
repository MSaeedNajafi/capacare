import { Button } from '@/components/common/button';
import { Text } from '@/components/common/text';
import { Avatar, Card, CardBody, CardFooter, CardHeader, Chip } from '@nextui-org/react';
import Image from 'next/image';
import { FaAngleRight } from 'react-icons/fa6';
import styles from './news-card.module.scss';

// TODO:AP - Interpolate sanity content
// TODO:AP - Add correct source for Avatar
// TODO:AP - Add correct source for Image and use correct component
// TODO:AP - Add correct link for button
type NewsCardProps = {
  // TODO:AP - Change to required
  content?: {
    title: string;
    description: string;
    authorName: string;
    newImage: {
      image: string;
      alt: string;
    };
    portableTextEditor: string;
  };
  orientation: 'portrait' | 'landscape';
  className?: string;
};

export const NewsCard = ({ content, orientation, className }: NewsCardProps) => {
  const commonOrientationBaseStyles = 'flex items-center gap-6 p-6';
  const commonOrientationHeaderStyles = 'p-0 flex-grow place-items-start justify-start items-start';
  const commonOrientationBodyStyles = 'px-0 pt-3 pb-4 flex-grow-0';
  const commonOrientationFooterStyles = 'flex gap-4 p-0 overflow-visible';

  return (
    <Card
      className={className}
      classNames={
        orientation === 'landscape'
          ? {
              base: `${commonOrientationBaseStyles} flex-row`,
              header: `${commonOrientationHeaderStyles}`,
              body: `${commonOrientationBodyStyles} xl:max-w-[calc(100%-80px)]`,
              footer: `${commonOrientationFooterStyles}`,
            }
          : {
              base: `${commonOrientationBaseStyles} flex-col`,
              header: `${commonOrientationHeaderStyles}`,
              body: `${commonOrientationBodyStyles}`,
              footer: `${commonOrientationFooterStyles} flex-col items-start`,
            }
      }
    >
      <div
        className={`relative aspect-video h-auto w-full ${orientation === 'landscape' ? 'max-w-[350px]' : 'max-w-[100%]'} max-h-[250px] flex-shrink-0 basis-[40%] overflow-hidden rounded-lg`}
      >
        {/* TODO:AP - Replace with Sanity image*/}
        <Image
          src="https://images.unsplash.com/photo-1727707185480-a50e6090b58c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8"
          alt="placeholder"
          layout="fill"
          objectFit="cover"
          className="absolute inset-0 h-full w-full"
        />
      </div>

      <section className="flex h-full flex-grow basis-[60%] flex-col">
        <CardHeader>
          <Text variant="h5">Card Title</Text>
        </CardHeader>

        <CardBody>
          <Text variant="p">
            The Wellington fire disaster on November 5th 2021, that claimed more than 100 lives, highlighted the need for skills in the. The
            Wellington...
          </Text>
        </CardBody>

        <CardFooter>
          <Chip variant="flat" color="success" radius="sm">
            <Text variant="span" className="text-sm font-bold">
              November 7th, 2023
            </Text>
          </Chip>

          <div className="flex w-full">
            <div className="flex items-center gap-4">
              <Avatar
                classNames={{
                  base: 'bg-danger-100 border-solid border-2 border-danger',
                  icon: 'text-danger-200',
                }}
                showFallback
                size="sm"
                // TODO:AP - Add correct source
                src=""
              />
              <Text variant="span">Author Name</Text>
            </div>

            {/* TODO:AP - pass slug from content fetched from sanity */}
            <Button className={styles.cardButton} isIconOnly iconSize="sm" radius="lg" isLinkButton href={`/news/test-one`}>
              <FaAngleRight />
            </Button>
          </div>
        </CardFooter>
      </section>
    </Card>
  );
};
