import { Section } from '@/components/section';
import { MdArrowForward } from 'react-icons/md';
import { TrainerTabsContent } from './tabs-content';

const CONTENT = {
  title: 'Become a Trainer',
  subtitle: 'Join us as a volunteer and make a difference',
  cta: {
    text: 'Apply as a Trainer',
    email: 'post@capacare.org',
  },
};

const COLORS = {
  primary: '#0B1F3A',
  accent: '#D84A4A',
};

const STYLES = {
  container: 'content-container',
  content: 'mx-auto max-w-7xl',
  cta: {
    wrapper: 'mt-12 text-center',
    button: 'group inline-flex items-center gap-2 rounded-full px-8 py-4 text-white transition-all duration-300',
    text: 'font-medium',
    icon: 'h-5 w-5 transition-transform duration-300 group-hover:translate-x-1',
  },
};

const BecomeTrainer = () => {
  return (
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

          {/* Call to Action Button */}
          <div className={STYLES.cta.wrapper}>
            <a href={`mailto:${CONTENT.cta.email}`} className={`${STYLES.cta.button} bg-[${COLORS.accent}] hover:bg-[${COLORS.primary}]`}>
              <span className={STYLES.cta.text}>{CONTENT.cta.text}</span>
              <MdArrowForward className={STYLES.cta.icon} />
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default BecomeTrainer;
