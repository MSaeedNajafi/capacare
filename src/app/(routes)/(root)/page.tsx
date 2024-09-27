import HomePageCarousel from '@/components/carousel/HomePageCarousel';
import { Text } from '@/components/common/text';

export default function Home() {
  return (
    <div>
      <Text variant="h1">Home Page</Text>
      <HomePageCarousel />
      {/* <Text variant="h2" className="mt-12">
        Under Construction
      </Text> */}
    </div>
  );
}
