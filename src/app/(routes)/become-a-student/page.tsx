import { Section } from '@/components/section';
import { TabsContent } from './tabs-content';
import { Application } from '@/components/application';

const CONTENT = {
  title: 'Become a Student',
  subtitle: 'Join us as a volunteer and make a difference',
  cta: {
    text: 'Apply as a Student',
    email: 'post@capacare.org',
  },
};

const STYLES = {
  container: 'content-container',
  content: 'mx-auto max-w-7xl',
};

const BecomeTrainer = () => {
  return (
    <>
      {/* Information Section */}
      <Section
        sectionTitleVariant="h1"
        sectionTitle={CONTENT.title}
        sectionSubtitle={CONTENT.subtitle}
        isTopSection={true}
        centerText={true}
        highlightWordsFromEnd={1}
      >
        <div className={STYLES.container}>
          <div className={STYLES.content}>
            <TabsContent />
          </div>
        </div>
      </Section>

      {/* Application Section */}
      <Section
        sectionTitleVariant="h2"
        backgroundColor="secondary"
        sectionTitle="Apply as Student"
        sectionSubtitle="Transform lives through surgical training in Sierra Leone - become a skilled provider of essential emergency and obstetric care"
        highlightWordsFromEnd={1}
      >
        <Application />
      </Section>
    </>
  );
};

export default BecomeTrainer;
