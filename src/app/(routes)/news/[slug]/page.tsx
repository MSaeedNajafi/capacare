import { client } from '@/lib/sanity/client';
import { groq } from 'next-sanity';
import { PortableTextRenderer } from '@/components/common/portable-text-renderer';
import { Text } from '@/components/common/text';
import { SanityImage } from '@/components/sanity-image';
import { formatDate } from '@/lib/utils/format-date/format-date';
import { Avatar, Chip } from '@nextui-org/react';
import { getUrlForSanityImage } from '@/lib/utils/get-sanity-image-url/get-sanity-image-url';
import { Button } from '@/components/common/button';
import { SanityImageData } from '@/lib/common-types/image';

type ArticleContent = {
  title: string;
  description: string;
  featuredImage: SanityImageData;
  portableTextEditor: any[];
  authorName: string;
  authorAvatar?: SanityImageData;
  publishedDate: string;
};

type PageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  const params = await client.fetch(groq`
    *[_type == "newsArticle"]{
      "slug": slug.current
    }
  `);

  return params.map((param: { slug: string }) => ({
    slug: param.slug,
  }));
}

export default async function ArticlePage({ params }: PageProps) {
  const QUERY = groq`
    *[_type == "newsArticle" && slug.current == $slug][0] {
      title,
      description,
      "featuredImage": featuredImage {
        "asset": image,
        "alt": alt,
        "caption": caption
      },
      portableTextEditor,
      authorName,
      "authorAvatar": authorAvatar {
        "asset": asset,
      },
      publishedDate
    }
  `;

  const article: ArticleContent = await client.fetch(QUERY, params);

  if (!article) {
    return <div>Article not found</div>;
  }

  const getAvatarSource = () => {
    const avatarImageBuilder = getUrlForSanityImage(article.authorAvatar?.asset!);
    const avatarSource = avatarImageBuilder ? avatarImageBuilder.url() : '';
    const hasAvatarSource = avatarSource !== '';

    return { avatarSource, hasAvatarSource };
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-16">
      {/* Back Button */}
      <Button className="mb-12" isLinkButton href="/news">
        Back to News
      </Button>

      {/* Article Header */}
      <header className="mb-12 space-y-8 text-center lg:mb-16">
        <Text variant="h1" className="mb-6">
          {article.title}
        </Text>
        <Text variant="h3" className="mb-8 text-gray-600 dark:text-gray-300">
          {article.description}
        </Text>

        <div className="flex flex-col items-center justify-center gap-6 text-gray-500 sm:flex-row">
          <div className="flex items-center gap-3">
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
            <Text variant="span">{article.authorName}</Text>
          </div>

          <Chip variant="flat" color="success" radius="sm">
            <Text variant="span" className="text-sm font-bold">
              {formatDate(article.publishedDate)}
            </Text>
          </Chip>
        </div>
      </header>

      {/* Featured Image */}
      {article.featuredImage && (
        <div className="mb-6 space-y-3 lg:mb-10">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <SanityImage
              imageAsset={article.featuredImage.asset}
              imageAlt={article.featuredImage.alt || article.title}
              fill
              className="object-cover"
            />
          </div>
          {article.featuredImage.caption && (
            <Text variant="span" className="block text-sm text-gray-600 dark:text-gray-400">
              {article.featuredImage.caption}
            </Text>
          )}
        </div>
      )}

      {/* Article Content */}
      <div className="prose prose-lg dark:prose-invert mx-auto">
        <PortableTextRenderer value={article.portableTextEditor} />
      </div>
    </article>
  );
}
