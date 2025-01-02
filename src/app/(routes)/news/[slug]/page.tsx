import { Metadata, ResolvingMetadata } from 'next';
import { frontendClient } from '@/lib/sanity/frontend-client';
import { groq } from 'next-sanity';
import { PortableTextRenderer } from '@/components/common/portable-text-renderer';
import { Text } from '@/components/common/text';
import { SanityImage } from '@/components/sanity-image';
import { formatDate } from '@/lib/utils/format-date/format-date';
import { Avatar, Chip } from '@nextui-org/react';
import { getUrlForSanityImage } from '@/lib/utils/get-sanity-image-url/get-sanity-image-url';
import { Button } from '@/components/common/button';
import { article as ARTICLE_QUERY } from '@/lib/sanity/queries/article';
import { NewsArticle } from '@/lib/common-types/news';
import ArticleNotFound from '@/app/(routes)/news/[slug]/article-not-found';

type PageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  const params = await frontendClient.fetch(groq`
    *[_type == "newsArticle"]{
      "slug": slug.current
    }
  `);

  return params.map((param: { slug: string }) => ({
    slug: param.slug,
  }));
}

export async function generateMetadata({ params }: PageProps, parent: ResolvingMetadata): Promise<Metadata> {
  const article: NewsArticle = await frontendClient.fetch(ARTICLE_QUERY, params);

  if (!article) {
    return {};
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://your-domain.com';
  const articleUrl = `${baseUrl}/news/${params.slug}`;

  const getAvatarUrl = () => {
    if (!article.authorAvatar || !article.authorAvatar.asset) {
      return '';
    }
    const imageBuilder = getUrlForSanityImage(article.authorAvatar.asset);
    if (!imageBuilder) {
      return '';
    }
    return imageBuilder.url();
  };

  const getFeaturedImageUrl = () => {
    if (!article.featuredImage || !article.featuredImage.asset) {
      return '';
    }
    const imageBuilder = getUrlForSanityImage(article.featuredImage.asset);
    if (!imageBuilder) {
      return '';
    }
    return imageBuilder.url();
  };

  const avatarUrl = getAvatarUrl();
  const featuredImageUrl = getFeaturedImageUrl();

  return {
    title: article.title,
    description: article.description,
    authors: [{ name: article.authorName, url: avatarUrl }],
    openGraph: {
      title: article.title,
      description: article.description,
      url: articleUrl,
      siteName: process.env.NEXT_PUBLIC_SITE_NAME || 'Your Site Name',
      images: featuredImageUrl
        ? [
            {
              url: featuredImageUrl,
              alt: article.featuredImage?.alt || article.title,
            },
          ]
        : [],
      locale: 'en_US',
      type: 'article',
      publishedTime: article.publishedAt,
      authors: article.authorName,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: featuredImageUrl ? [featuredImageUrl] : [],
      creator: process.env.NEXT_PUBLIC_TWITTER_HANDLE,
    },
    alternates: {
      canonical: articleUrl,
    },
    other: {
      'article:published_time': article.publishedAt,
      'article:author': article.authorName,
      'script:ld+json': JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: article.title,
        description: article.description,
        image: featuredImageUrl,
        datePublished: article.publishedAt,
        author: [
          {
            '@type': 'Person',
            name: article.authorName,
            url: avatarUrl,
          },
        ],
        publisher: {
          '@type': 'Organization',
          name: process.env.NEXT_PUBLIC_SITE_NAME,
          logo: {
            '@type': 'ImageObject',
            url: `${baseUrl}/logo.png`,
          },
        },
      }),
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const article: NewsArticle = await frontendClient.fetch(ARTICLE_QUERY, params);

  if (!article) {
    return <ArticleNotFound />;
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
          {article.subtitle}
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
              {formatDate(article.publishedAt)}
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
