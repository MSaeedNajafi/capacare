'use client';
import Link from 'next/link';
import styles from './index.module.css';
import { FiMapPin, FiMail, FiFacebook, FiInstagram } from 'react-icons/fi';
import { Text } from '@/ui/components/elements/Text';
import { Divider } from '@nextui-org/divider';
import { Logo } from '@/ui/components/elements/Logo';
import { navitems } from '@/ui/components/sections/header/index';
import { SocialIcon } from '@/ui/components/elements/SocialIcon';

export const Footer: React.FC = () => {
  return (
    <footer className={styles.footerContainer}>
      <div className="flex flex-wrap gap-8 md:flex-row md:flex-wrap lg:flex-nowrap">
        {/* Column 1 */}
        <div className="min-w-[200px] flex-1">
          <Logo src="/static/capacare_logo_footer.png" width={150} height={150} />
          <Text additionalClasses="mb-4 text-customTextColor" variant="caption">
            CapaCare is a non-profit humanitarian organization dedicated to medical education and training in developing countries.
          </Text>

          <div className={styles.socialIconContainer}>
            <SocialIcon redirectUrl="https://www.facebook.com" size={20} Icon={FiFacebook} />
            <SocialIcon redirectUrl="https://www.instagram.com" size={20} Icon={FiInstagram} />
          </div>
        </div>

        {/* Column 2 */}
        <div className="min-w-[240px] flex-1">
          <div className="flex flex-row items-center gap-2.5">
            <SocialIcon size={20} Icon={FiMapPin} />
            <Text additionalClasses="text-primary-400 font-bold" variant="body2">
              CapaCare International
            </Text>
          </div>

          <div className="flex flex-row items-center gap-2.5">
            <address className="mb-4 mt-4 not-italic">
              <Text additionalClasses="text-customTextColor" variant="caption">
                c/o Dr. Håkon Bolkan
              </Text>
              <Text additionalClasses="text-customTextColor" variant="caption">
                St. Olavs Hospital
              </Text>
              <Text additionalClasses="text-customTextColor" variant="caption">
                Kirurgisk Avdeling
              </Text>
              <Text additionalClasses="text-customTextColor" variant="caption">
                Postboks 3250 Sluppen
              </Text>
              <Text additionalClasses="text-customTextColor" variant="caption">
                N-7006 Trondheim
              </Text>
              <Text additionalClasses="text-customTextColor" variant="caption">
                Norge
              </Text>
            </address>
          </div>
          <Divider className="mb-4 w-full bg-white" />

          <div className="flex flex-row items-center gap-2.5">
            <SocialIcon size={20} Icon={FiMail} />
            <Text variant="caption">
              <Link className="text-customTextColor hover:text-primary-400 hover:no-underline" href="mailto:post@capacare.org">
                post@capacare.org
              </Link>
            </Text>
          </div>
        </div>

        {/* Column 3 */}
        <div className="min-w-[240px] flex-1">
          <div className="flex flex-row items-center gap-2.5">
            <SocialIcon size={20} Icon={FiMapPin} />
            <Text additionalClasses="text-primary-400 font-bold" variant="body2">
              CapaCare Netherlands
            </Text>
          </div>
          <Text additionalClasses="mb-4 mt-4" variant="caption">
            NSBI: 94996
          </Text>
          <Divider className="mb-4 w-full bg-white" />
          <div className="flex flex-row items-center gap-2.5">
            <SocialIcon size={20} Icon={FiMail} />

            <Text variant="caption">
              <Link className="text-customTextColor hover:text-primary-400 hover:no-underline" href="mailto:capacarenetherlands@capacare.org">
                capacarenetherlands@capacare.org
              </Link>
            </Text>
          </div>
        </div>

        {/* Column 4 */}
        <div className="min-w-[160px] flex-1">
          <Text additionalClasses="text-primary-400 mb-2 font-bold" variant="h5">
            Navigation
          </Text>

          <nav className="flex flex-col gap-5">
            {navitems.map((item, index) => (
              <Text variant="caption" key={index} additionalClasses="font-bold">
                <Link key={index} href={item.url} className={styles.navLinks}>
                  {item.label.toUpperCase()}
                </Link>
              </Text>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};
