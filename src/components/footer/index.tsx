import React from 'react';
import classNames from 'classnames';
import { getUrlForSanityImage } from '@/lib/utils/get-sanity-image-url/get-sanity-image-url';
import { Logo } from '@/components/common/logo';
import { Text } from '@/components/common/text';
import { FooterIcons } from '@/components/common/footer-icons';
import { SocialIcon } from '../common/social-icon';
import { FiMapPin } from 'react-icons/fi';
import { NavItem } from '@/lib/common-types/nav-item';
import { Link } from '@nextui-org/react';

interface FooterProps {
  footerData: any;
  className?: string;
  navItems?: NavItem[];
}

export function Footer({ footerData, className, navItems }: FooterProps) {
  if (!footerData) return null;

  return (
    <footer className={classNames(className, 'bg-warning-500 py-8 text-white')}>
      <div className="mx-auto ">
        {/* <div className="flex flex-wrap justify-center space-x-8 md:justify-between"> */}
        {/* <div className="flex flex-wrap justify-center space-x-8 "> */}
        <div className="flex flex-col justify-center gap-4 space-x-0  md:flex-row md:flex-wrap lg:space-x-8">
          {footerData.columns.map((column: any, index: number) => {
            const columnCount = column.columnCount || 1;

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
            if (columnCount === 5) {
              flexClass = 'flex-1 md:flex-1/5'; // For 5 columns, each takes 20% width
              justifyClass = 'justify-around'; // Space-around for 5 columns
            }

            return (
              <div key={index} className={classNames('footer-column', flexClass, justifyClass)}>
                {column.showHeader && (
                  <div className="mb-4 flex flex-row items-center  gap-2.5">
                    {column.showIconWithHeader && <SocialIcon size={20} Icon={FiMapPin} />}
                    {column.title && (
                      <Text className="font-bold text-primary-400" variant="h6">
                        {column.title}
                      </Text>
                    )}
                  </div>
                )}
                {Array.isArray(column.content) && column.content.length > 0 ? (
                  column.content.map((item: any, idx: number) => {
                    switch (item._type) {
                      case 'reference':
                        if (item._ref === 'navigation') {
                          return (
                            <nav className="flex flex-col gap-5 ">
                              {navItems &&
                                navItems.map((item, index) => {
                                  return (
                                    <Link key={index} href={item.url} className="text-sm no-underline hover:text-primary-400 ">
                                      <Text key={index} variant="btnText" className="text-default-700 hover:text-primary-400">
                                        {item.label.toUpperCase()}
                                      </Text>
                                    </Link>
                                  );
                                })}
                            </nav>
                          );
                        }
                        return null;
                      case 'logo':
                        const logoUrl = getUrlForSanityImage(item.image)?.url() ?? ''; // Resolve the image URL
                        return (
                          <div key={idx}>
                            <Logo src={logoUrl} width={150} />
                          </div>
                        );

                      case 'description':
                        return (
                          <Text key={idx} className="mb-4 text-xs text-default-700">
                            {item.text}
                          </Text>
                        );
                      case 'icons':
                        return (
                          <div key={idx} className="mb-4">
                            <FooterIcons icons={item.platforms} />
                          </div>
                        );
                      case 'address':
                        return (
                          <div key={idx} className="flex flex-row items-center gap-2.5">
                            <address className="mb-4 mt-4 not-italic">
                              {item.recipient && <Text className="text-default-700">{item.recipient}</Text>}
                              {item.line1 && <Text className="text-default-700">{item.line1}</Text>}
                              {item.line2 && <Text className="text-default-700">{item.line2}</Text>}
                              {item.streetAddress && <Text className="text-default-700">{item.streetAddress}</Text>}
                              {item.postalCode && item.city && <Text className="text-default-700">{`${item.city}, ${item.postalCode}`}</Text>}
                              {item.country && <Text className="text-default-700">{item.country}</Text>}
                            </address>
                          </div>
                        );
                      case 'separator':
                        return <hr key={idx} className="my-4 border-t border-white" />;
                      case 'link':
                        return (
                          <div className="mb-5">
                            <Link key={idx} href={item.href} className="text-sm no-underline hover:text-primary-400 ">
                              <Text key={idx} variant="btnText" className="text-default-700 hover:text-primary-400">
                                {item.name.toUpperCase()}
                              </Text>
                            </Link>
                          </div>
                        );
                      default:
                        return null;
                    }
                  })
                ) : (
                  <Text>No content Selected.</Text>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {footerData.copyright && (
        <div className="footer-copyright mt-8 text-center">
          <Text>
            {new Date().getFullYear()} © {footerData.copyright}
          </Text>
        </div>
      )}
    </footer>
  );
}
