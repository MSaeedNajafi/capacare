import Image from 'next/image';
import styles from './index.module.css';
import { Text } from '@/ui/components/elements/Text';

type BlogProps = {
  image: string;
  title: String;
  description: string;
  onClick: () => void;
};

export const Blog: React.FC<BlogProps> = ({ image, title, description, onClick }) => {
  return (
    <div>
      <Text></Text>
    </div>
  );
};
