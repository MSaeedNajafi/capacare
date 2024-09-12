'use client';
import styles from './logo.module.scss';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface LogoProps {
  width: number;
  src: string;
}

export const Logo = ({ width, src }: LogoProps) => {
  const router = useRouter();
  const redirect = () => {
    router.push('/');
  };
  return (
    <div className={styles.logo} onClick={redirect}>
      <Image src={src} width={width} height={width} alt="capacare logo image" />
    </div>
  );
};
