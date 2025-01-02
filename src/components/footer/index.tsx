import React from 'react';
import classNames from 'classnames';
import { getUrlForSanityImage } from '@/lib/utils/get-sanity-image-url/get-sanity-image-url';
import { Logo } from '@/components/common/logo';
import { Text } from '@/components/common/text';

interface FooterProps {
  footerData: any;
  className?: string; // Allow className to be passed as a prop
}

export function Footer({ footerData, className }: FooterProps) {
  if (!footerData) return null;

  return (
    <footer className={classNames(className, 'bg-warning-500 py-8 text-white')}>
      <div className="mx-auto ">
        {/* Flex container for the footer columns */}
        <div className="flex flex-wrap justify-center md:justify-between">
          {footerData.columns.map((column: any, index: number) => {
            // Determine the number of columns in the row
            const columnCount = column.columnCount || 1; // Default to 1 column if not provided

            // Dynamically set flex classes based on columnCount
            let flexClass = 'flex-1'; // Default to flex-1 for 1 column
            let justifyClass = 'justify-center'; // Default to center for 1 column

            if (columnCount === 2) {
              flexClass = 'flex-1 md:flex-1/2'; // For 2 columns, each takes 50% width
              justifyClass = 'justify-center'; // Center the 2 columns
            }
            if (columnCount === 3) {
              flexClass = 'flex-1 md:flex-1/3'; // For 3 columns, each takes 33% width
              justifyClass = 'justify-around'; // Space-around for 3 columns
            }
            if (columnCount === 4) {
              flexClass = 'flex-1 md:flex-1/4'; // For 4 columns, each takes 25% width
              justifyClass = 'justify-around'; // Space-around for 4 columns
            }

            return (
              <div key={index} className={classNames('footer-column', flexClass, justifyClass)}>
                {column.showHeader && column.title && <h3 className="text-center text-xl font-semibold">{column.title}</h3>}
                {column.content.map((item: any, idx: number) => {
                  switch (item._type) {
                    case 'navigation':
                      return (
                        <ul key={idx} className="text-center">
                          {item.navItems.map((navItem: any) => (
                            <li key={navItem.url}>
                              <a href={navItem.url} className="text-sm text-white hover:text-primary-400">
                                {navItem.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      );
                    case 'logo':
                      const logoUrl = getUrlForSanityImage(item.image)?.url() ?? ''; // Resolve the image URL
                      console.log('logoUrl ', logoUrl);
                      return (
                        <div key={idx} className="flex justify-center">
                          <Logo src={logoUrl} width={350} />
                        </div>
                      );

                    case 'description':
                      return (
                        <Text key={idx} className="mb-4 text-xs text-default-700">
                          {item.text}
                        </Text>
                      );
                    case 'socialIcons':
                      return (
                        <div key={idx} className="social-icons flex justify-center space-x-4">
                          {item.platforms.map((platform: any) => (
                            <a key={platform.url} href={platform.url} className="text-white hover:text-primary-400">
                              <i className={platform.icon}></i> {platform.platform}
                            </a>
                          ))}
                        </div>
                      );
                    case 'address':
                      return (
                        <address key={idx} className="text-center">
                          <i className={item.icon}></i> {item.addressLine}
                        </address>
                      );
                    case 'separator':
                      return <hr key={idx} className="my-4 border-t border-white" />;
                    default:
                      return null;
                  }
                })}
              </div>
            );
          })}
        </div>
      </div>

      {footerData.copyright && (
        <div className="footer-copyright mt-8 text-center">
          <p>{footerData.copyright}</p>
        </div>
      )}
    </footer>
  );
}
