import { Button } from '@/components/common/button';
import { EllipsizedText } from '@/components/common/ellipsized-text/ellipsized-text';
import { Text } from '@/components/common/text';
import { SanityImage } from '@/components/sanity-image';
import { NewsArticle } from '@/lib/common-types/news';
import { formatDate } from '@/lib/utils/format-date/format-date';
import { getUrlForSanityImage } from '@/lib/utils/get-sanity-image-url/get-sanity-image-url';
import { Avatar, Card, CardBody, CardFooter, CardHeader, Chip } from '@nextui-org/react';
import classNames from 'classnames';
import { FaAngleRight } from 'react-icons/fa6';
import styles from './news-card.module.scss';
import { BorderRadius, IconSize } from '@/lib/utils/design-tokens/design-tokens';

type NewsCardProps = {
  content: NewsArticle;
  orientation: 'portrait' | 'landscape';
  className?: string;
};

export const NewsCard = ({ content, orientation, className }: NewsCardProps) => {
  const commonOrientationBaseStyles = 'flex items-center gap-6 p-6 shadow-md';
  const commonOrientationHeaderStyles = 'p-0';
  const commonOrientationBodyStyles = 'px-0 pt-3 pb-4 flex-grow';
  const commonOrientationFooterStyles = 'flex gap-4 p-0 overflow-visible';

  const getAvatarSource = () => {
    const avatarImageBuilder = getUrlForSanityImage(content.authorAvatar?.image);
    const avatarSource = avatarImageBuilder ? avatarImageBuilder.url() : '';
    const hasAvatarSource = avatarSource !== '';

    return { avatarSource, hasAvatarSource };
  };

  return (
    <Card
      className={classNames(className, styles.newsCard)}
      classNames={
        orientation === 'landscape'
          ? {
              base: `${commonOrientationBaseStyles} flex-row`,
              header: `${commonOrientationHeaderStyles}`,
              body: `${commonOrientationBodyStyles}`,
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
        className={`relative aspect-video h-full w-full ${orientation === 'landscape' ? 'max-w-[350px]' : 'max-w-[100%]'} max-h-[250px] flex-shrink-0 basis-[40%] overflow-hidden rounded-lg`}
      >
        <SanityImage
          imageAsset={content.featuredImage.image}
          imageAlt={content.featuredImage.alt}
          fill
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      <section className="flex h-full w-full flex-grow basis-[60%] flex-col">
        <CardHeader>
          <Text variant="h5">{content.title}</Text>
        </CardHeader>

        <CardBody>
          <EllipsizedText linesToClamp={3}>{content.description}</EllipsizedText>
        </CardBody>

        <CardFooter>
          <Chip variant="flat" color="success" radius="sm">
            <Text variant="span" className="text-sm font-bold">
              {formatDate(content.publishedDate)}
            </Text>
          </Chip>

          <div className="flex w-full">
            <div className="flex items-center gap-4">
              <Avatar
                classNames={{
                  base: 'bg-danger-100 border-solid border-2 border-danger',
                  icon: 'text-danger-200',
                }}
                showFallback={!getAvatarSource().hasAvatarSource}
                size="sm"
                alt="Author Avatar"
                src={getAvatarSource().avatarSource}
              />

              <Text variant="span">{content.authorName || 'Capacare'}</Text>
            </div>

            <Button
              className={styles.cardButton}
              isIconOnly
              iconSize={IconSize.Small}
              radius={BorderRadius.Large}
              isLinkButton
              href={`/news/${content.slug.current}`}
            >
              <FaAngleRight />
            </Button>
          </div>
        </CardFooter>
      </section>
    </Card>
  );
};
