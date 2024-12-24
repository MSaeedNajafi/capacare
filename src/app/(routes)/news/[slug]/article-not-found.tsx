import React from 'react';
import { MdArticle } from 'react-icons/md';
import { Button } from '@/components/common/button';
import { Text } from '@/components/common/text';

const ArticleNotFound = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-16">
      <div className="flex flex-col items-center justify-center space-y-8 text-center">
        {/* Icon */}
        <div className="rounded-full bg-gray-100 p-6 dark:bg-gray-800">
          <MdArticle className="h-16 w-16 text-gray-400 dark:text-gray-500" />
        </div>

        {/* Text Content */}
        <div className="space-y-4">
          <Text variant="h1" className="text-4xl font-bold">
            Article Not Found
          </Text>
          <Text variant="p" className="text-gray-600 dark:text-gray-300">
            We couldn&apos;t find the article you&apos;re looking for. It may have been moved, deleted, or never existed.
          </Text>
        </div>

        {/* Additional Actions */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button isLinkButton href="/news">
            Browse All Articles
          </Button>
          <Button isLinkButton href="/">
            Go to Homepage
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ArticleNotFound;
