'use client';
import { Image } from '../image';
import styles from './index.module.css';
import { useRouter } from 'next/navigation';

interface LogoProps {
  width?: number | undefined;
  height?: number | undefined;
  src: string;
}

export const Logo: React.FC<LogoProps> = ({ width = undefined, height = undefined, src }: LogoProps) => {
  const router = useRouter();
  const redirect = () => {
    router.push('/');
  };
  return (
    <div className={styles.logo} onClick={redirect}>
      <Image url={src} text="capacare logo image" width={width} height={height} />
    </div>
  );
};
