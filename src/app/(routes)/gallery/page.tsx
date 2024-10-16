import { Section } from '@/components/section';
import { EasyMasonryComponent } from '@/components/masonry/client';

export default function Gallery() {
  return (
    <Section
      sectionTitle={'Gallery'}
      sectionSubtitle={
        'We provide medical education and training to increase the number of skilled staff at district hospitals - View our gallery to see photos of training sessions, workshops, and hands-on activities that are helping to build a stronger healthcare workforce.'
      }
      sectionTitleVariant="h2"
    >
      <EasyMasonryComponent />
    </Section>
  );
}
