import styles from './hamburger-menu.module.scss';

type HamburgerMenuProps = {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (value: boolean) => void;
};

export const HamburgerMenu = ({ mobileMenuOpen, setMobileMenuOpen }: HamburgerMenuProps) => {
  return (
    <div className={styles.hamburgerMenuContainer}>
      <button
        className={styles.hamburgerMenu}
        onClick={() => {
          setMobileMenuOpen(!mobileMenuOpen);
        }}
      >
        <div className={`${styles.bar} ${mobileMenuOpen ? styles.bar1Open : ''}`}></div>
        <div className={`${styles.bar} ${mobileMenuOpen ? styles.bar2Open : ''}`}></div>
        <div className={`${styles.bar} ${mobileMenuOpen ? styles.bar3Open : ''}`}></div>
      </button>
    </div>
  );
};
