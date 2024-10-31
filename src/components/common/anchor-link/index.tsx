import classNames from 'classnames';
import Link from 'next/link';
import { FaExternalLinkAlt } from 'react-icons/fa';

type AnchorLinkProps = {
  children: React.ReactNode;
  href: string;
  isExternal: boolean;
  className?: string;
  contentEditable?: boolean;
};

export const AnchorLink = ({ children, href, isExternal, className, contentEditable }: AnchorLinkProps) => {
  const classes = classNames('inline-flex underline text-success-600 hover:no-underline hover:text-success-700 transition-all', className, {
    'items-center': isExternal,
  });

  return (
    <Link
      contentEditable={contentEditable}
      className={classes}
      href={href}
      target={isExternal ? '_blank' : '_self'}
      rel={isExternal ? 'noopener noreferrer' : undefined}
    >
      {children}
      {isExternal && (
        <>
          <FaExternalLinkAlt className="mb-[2px] ml-2 inline" />
          <span className="sr-only">Opens in new tab</span>
        </>
      )}
    </Link>
  );
};
