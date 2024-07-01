'use client';
import styles from './index.module.css'; // Import the CSS module
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface LogoProps {
  width: number;
  height: number;
  src: string;
}

export default function Logo({ width, height, src }: LogoProps) {
  const router = useRouter();
  const redirect = () => {
    router.push('/');
  };
  return (
    <div className={styles.logo} onClick={redirect}>
      <Image src={src} width={width} height={height} alt="Picture of the author" />
    </div>
  );
}
