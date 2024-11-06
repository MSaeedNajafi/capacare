import { Section } from '@/components/section';
import { TrainerTabsContent } from './tabs-content';
import { Application } from '@/components/application';

const CONTENT = {
  title: 'Become a Trainer',
  subtitle: 'Join us as a volunteer and make a difference',
  cta: {
    text: 'Apply as a Trainer',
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
          {/* Content */}
          <div className={STYLES.content}>
            <TrainerTabsContent />
          </div>
        </div>
      </Section>

      {/* Application Section */}
      <Section
        sectionTitleVariant="h2"
        backgroundColor="secondary"
        sectionTitle="Apply as Trainer"
        sectionSubtitle="Train the next generation of surgical providers in Sierra Leone and make a lasting impact on maternal and emergency care in West Africa"
        highlightWordsFromEnd={1}
      >
        <Application />
      </Section>
    </>
  );
};

export default BecomeTrainer;
