import React from 'react';
import classNames from 'classnames';
import styles from './footer.module.scss';

interface FooterProps {
  footerData: any;
  className?: string; // Allow className to be passed as a prop
}

export function Footer({ footerData, className }: FooterProps) {
  if (!footerData) return null;

  return (
    <footer className={classNames(className, styles.footerContainer)}>
      <div className="footer-columns">
        {footerData.columns.map((column: any, index: number) => (
          <div key={index} className="footer-column">
            {column.title && <h3>{column.title}</h3>}
            {column.content.map((item: any, idx: number) => {
              switch (item._type) {
                case 'navigation':
                  return (
                    <ul key={idx}>
                      {item.navItems.map((navItem: any) => (
                        <li key={navItem.url}>
                          <a href={navItem.url}>{navItem.label}</a>
                        </li>
                      ))}
                    </ul>
                  );
                case 'logo':
                  return <img key={idx} src={item.image} alt={item.altText} />;
                case 'description':
                  return (
                    <p key={idx}>
                      <i className={item.icon}></i> {item.text}
                    </p>
                  );
                case 'socialIcons':
                  return (
                    <div key={idx} className="social-icons">
                      {item.platforms.map((platform: any) => (
                        <a key={platform.url} href={platform.url}>
                          <i className={platform.icon}></i> {platform.platform}
                        </a>
                      ))}
                    </div>
                  );
                case 'address':
                  return (
                    <address key={idx}>
                      <i className={item.icon}></i> {item.addressLine}
                    </address>
                  );
                case 'separator':
                  return <hr />;
                default:
                  return null;
              }
            })}
          </div>
        ))}
      </div>
      {footerData.copyright && (
        <div className="footer-copyright">
          <p>{footerData.copyright}</p>
        </div>
      )}
    </footer>
  );
}
