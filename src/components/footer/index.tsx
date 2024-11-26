'use client';
import { Divider } from '@/components/common/divider';
import { Logo } from '@/components/common/logo';
import { SocialIcon } from '@/components/common/social-icon';
import { Text } from '@/components/common/text';
import classNames from 'classnames';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiFacebook, FiInstagram, FiMail, FiMapPin } from 'react-icons/fi';
import styles from './footer.module.scss';
import { NavItem } from '@/lib/common-types/nav-item';

interface FooterProps {
  navItems: NavItem[];
  [key: string]: any;
}

export const Footer = ({ navItems, ...restProps }: FooterProps) => {
  const { className } = restProps;
  const pathname = usePathname();

  return (
    <footer className={classNames(className, styles.footerContainer)}>
      <div className="flex flex-wrap gap-8 md:flex-row md:flex-wrap lg:flex-nowrap">
        {/* Column 1 */}
        <div className="min-w-[200px] flex-1">
          <Logo src="/static/capacare_logo_footer.png" width={150} />
          <Text className="mb-4 text-xs text-default-700">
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
            <Text className="font-bold text-primary-400" variant="h6">
              CapaCare International
            </Text>
          </div>

          <div className="flex flex-row items-center gap-2.5">
            <address className="mb-4 mt-4 not-italic">
              <Text className="text-default-700">c/o Dr. Håkon Bolkan</Text>
              <Text className="text-default-700">St. Olavs Hospital</Text>
              <Text className="text-default-700">Kirurgisk Avdeling</Text>
              <Text className="text-default-700">Postboks 3250 Sluppen</Text>
              <Text className="text-default-700">N-7006 Trondheim</Text>
              <Text className="text-default-700">Norge</Text>
            </address>
          </div>
          <Divider className="mb-6" />
          <div className="flex flex-row items-center gap-2.5">
            <SocialIcon size={20} Icon={FiMail} />
            <Text>
              <Link className="text-default-700 hover:text-primary-400 hover:no-underline" href="mailto:post@capacare.org">
                post@capacare.org
              </Link>
            </Text>
          </div>
        </div>

        {/* Column 3 */}
        <div className="min-w-[240px] flex-1">
          <div className="flex flex-row items-center gap-2.5">
            <SocialIcon size={20} Icon={FiMapPin} />
            <Text className="font-bold text-primary-400" variant="h6">
              CapaCare Netherlands
            </Text>
          </div>
          <Text className="mb-4 mt-4 text-default-700">NSBI: 94996</Text>
          <Divider className="mb-6" />
          <div className="flex flex-row items-center gap-2.5">
            <SocialIcon size={20} Icon={FiMail} />

            <Text>
              <Link className="text-xs text-default-700 hover:text-primary-400 hover:no-underline" href="mailto:capacarenetherlands@capacare.org">
                capacarenetherlands@capacare.org
              </Link>
            </Text>
          </div>
        </div>

        {/* Column 4 */}
        <div className="min-w-[160px] flex-1">
          <div className="mb-5 flex h-10 flex-row items-center gap-2.5">
            <Text className="font-bold text-primary-400" variant="h6">
              Navigation
            </Text>
          </div>

          <nav className="flex flex-col gap-5 ">
            {navItems.map((item, index) => {
              return (
                <Link key={index} href={item.url} className={styles.navLinks}>
                  <Text key={index} variant="btnText" className="text-default-700 hover:text-primary-400">
                    {item.label.toUpperCase()}
                  </Text>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </footer>
  );
};
