'use client';
import Link from 'next/link';
import styles from './index.module.scss';
import { FiMapPin, FiMail, FiFacebook, FiInstagram } from 'react-icons/fi';
import { Text } from '@/ui/components/elements/Text';
import { Logo } from '@/ui/components/elements/Logo';
import { navitems } from '@/ui/components/sections/header/index';
import { SocialIcon } from '@/ui/components/elements/SocialIcon';
import Divider from '@/ui/components/elements/Divider';
import classNames from 'classnames';
import { usePathname } from 'next/navigation';

export const Footer = ({ ...restProps }) => {
  const { className } = restProps;
  const pathname = usePathname();

  return (
    <footer className={classNames(className, styles.footerContainer)}>
      <div className="flex flex-wrap gap-8 md:flex-row md:flex-wrap lg:flex-nowrap">
        {/* Column 1 */}
        <div className="min-w-[200px] flex-1">
          <Logo src="/static/capacare_logo_footer.png" width={150} height={150} />
          <Text className="text-customTextColor mb-4 text-xs">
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
              <Text className="text-customTextColor">c/o Dr. Håkon Bolkan</Text>
              <Text className="text-customTextColor">St. Olavs Hospital</Text>
              <Text className="text-customTextColor">Kirurgisk Avdeling</Text>
              <Text className="text-customTextColor">Postboks 3250 Sluppen</Text>
              <Text className="text-customTextColor">N-7006 Trondheim</Text>
              <Text className="text-customTextColor">Norge</Text>
            </address>
          </div>
          <Divider className="mb-6" />
          <div className="flex flex-row items-center gap-2.5">
            <SocialIcon size={20} Icon={FiMail} />
            <Text>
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
            <Text className="font-bold text-primary-400" variant="h6">
              CapaCare Netherlands
            </Text>
          </div>
          <Text className="mb-4 mt-4">NSBI: 94996</Text>
          <Divider className="mb-6" />
          <div className="flex flex-row items-center gap-2.5">
            <SocialIcon size={20} Icon={FiMail} />

            <Text>
              <Link className="text-customTextColor text-xs hover:text-primary-400 hover:no-underline" href="mailto:capacarenetherlands@capacare.org">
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
            {navitems.map((item, index) => {
              return (
                <Link key={index} href={item.url} className={styles.navLinks}>
                  <Text key={index} variant="btnText">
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
