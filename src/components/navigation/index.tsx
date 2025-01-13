import { useRouter } from 'next/navigation';
import styles from './navigation.module.scss';
import classNames from 'classnames';
import { Button } from '../common/button';
import { FaHeart } from 'react-icons/fa6';
import { CustomButtonColor } from '@/components/common/button/enums';
import { NavItem } from '@/lib/common-types/nav-item';
import { NavLinkItem } from './NavLinkItem';
import { CookieSettingsButton } from '@/components/cookie-consent-manager/cookie-button/cookie-settings-button';

interface NavProp {
  navItems: NavItem[];
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (value: boolean) => void;
  size?: 'sm' | 'md' | 'lg';
}

export const Navigation = ({ navItems, isMobileMenuOpen, setMobileMenuOpen, size = 'md' }: NavProp) => {
  const router = useRouter();
  const classMobileOrDesktop = classNames({
    [styles.mobileView]: isMobileMenuOpen,
    [styles.desktopView]: !isMobileMenuOpen,
  });

  const handleNavClick = () => {
    if (isMobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className={classNames(classMobileOrDesktop)}>
      <div className={classNames(styles.container, isMobileMenuOpen ? 'px-6' : '')}>
        <div className={classNames(styles.linkContainer, isMobileMenuOpen ? 'max-h-screen w-full overflow-y-auto pr-4' : '')}>
          {navItems.map((navItem, index) => (
            <NavLinkItem
              key={index}
              label={navItem.label}
              url={navItem.url}
              childMenu={navItem.children}
              isMobileMenuOpen={isMobileMenuOpen}
              size={size}
              onCloseMenu={handleNavClick}
            />
          ))}
        </div>
        <div className={classNames('flex items-center gap-2', isMobileMenuOpen ? 'w-full flex-col' : '')}>
          <Button
            color={CustomButtonColor.Primary}
            size="md"
            isDonateButton
            endContentIcon={<FaHeart />}
            onClick={() => router.push('/donate')}
            className={classNames(isMobileMenuOpen ? 'w-full' : '', 'shadow-lg')}
          >
            Donate
          </Button>
          {isMobileMenuOpen && (
            <CookieSettingsButton
              variant="inline"
              onOpenSettings={() => {
                window.dispatchEvent(new Event('openCookieSettings'));
                setMobileMenuOpen(false);
              }}
              className="flex h-10 w-full justify-center rounded-md md:hidden"
            />
          )}
        </div>
      </div>
    </nav>
  );
};
