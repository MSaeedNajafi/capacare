/**
 * A clickable logo component that redirects to home page when clicked.
 * Uses Next.js Image component with width-based scaling.
 * Height is set to 0 as workaround for Next.js Image requirements while maintaining aspect ratio.
 * Props: width (number), src (string path to image)
 */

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
      {/*  
      The <Image /> component from Next.js requires both width and height to be provided,
      even if we only want to control the width. Setting `height` to `undefined` causes 
      the component to not work properly. As a workaround, we set the height to `0` 
      so that we can still dynamically control the width without affecting the layout.
      */}
      <Image src={src} width={width} height={0} alt="capacare logo image" />
    </div>
  );
};
