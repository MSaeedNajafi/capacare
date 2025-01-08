/**
 * NewsCard Component - A responsive card component for displaying news articles with flexible layouts.
 *
 * This component provides a rich display of news article content with two orientation options:
 * landscape (horizontal) and portrait (vertical). It handles various content types including
 * featured images, titles, descriptions, author information, and publication dates.
 *
 * Features:
 * - Responsive layout with portrait/landscape orientations
 * - Sanity.io image integration with optimized loading
 * - Author avatar display with fallback handling
 * - Ellipsized text for description overflow
 * - Interactive elements (read more button)
 * - Publication date formatting
 * - Semantic HTML structure with accessibility considerations
 *
 * Layout Details:
 * - Landscape: Image on left, content on right in a horizontal arrangement
 * - Portrait: Image on top, content below in a vertical stack
 * - Maintains aspect ratio for featured images
 * - Responsive spacing and sizing
 *
 * @prop content - NewsArticle object containing all article data
 *   - id: Unique identifier for the article
 *   - title: Article headline
 *   - description: Article summary/description
 *   - publishedAt: Publication date string
 *   - slug: URL-friendly identifier object
 *   - featuredImage: Sanity image data for article thumbnail
 *   - authorName: Name of the article's author
 *   - authorAvatar: Optional Sanity image data for author's avatar
 * @prop orientation - Layout direction ('portrait' | 'landscape')
 * @prop className - Optional additional CSS classes
 *
 * Technical Implementation:
 * - Uses NextUI Card component as base
 * - Implements dynamic classNames based on orientation
 * - Handles missing author avatars gracefully
 * - Optimizes image loading with Sanity's image pipeline
 */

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
    const avatarImageBuilder = getUrlForSanityImage(content.authorAvatar?.asset!);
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
          imageAsset={content.featuredImage.asset}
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
              {formatDate(content.publishedAt)}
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

            <Button className={styles.cardButton} isIconOnly iconSize="sm" radius="lg" isLinkButton href={`/news/${content.slug.current}`}>
              <FaAngleRight />
            </Button>
          </div>
        </CardFooter>
      </section>
    </Card>
  );
};
