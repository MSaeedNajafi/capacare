import styles from './index.module.css';

type HamburgerMenuProps = {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (value: boolean) => void;
};

export const HamburgerMenu: React.FC<HamburgerMenuProps> = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  return (
    <div className={styles.hamburgerMenuContainer}>
      <button
        className={styles.hamburgerMenu}
        onClick={() => {
          setMobileMenuOpen(!mobileMenuOpen);
        }}
      >
        <svg className={styles.svg} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          {mobileMenuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>
    </div>
  );
};
