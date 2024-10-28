import { Section } from '@/components/section';
import { MdArrowForward, MdAssignment, MdCardGiftcard, MdPeople } from 'react-icons/md';
import { TrainerTabsContent } from './tabs-content';

const CONTENT = {
  title: {
    main: 'Become a',
    highlight: 'Trainer',
  },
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
  container: 'min-h-screen bg-white pb-16 lg:pt-16',
  header: {
    wrapper: 'mb-12 text-center',
    title: 'mb-3 text-4xl font-bold sm:text-5xl',
    subtitle: 'text-gray-600',
  },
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
    <Section verticalPadding={false}>
      <div className={STYLES.container}>
        {/* Header */}
        <div className={STYLES.header.wrapper}>
          <h1 className={STYLES.header.title} style={{ color: COLORS.primary }}>
            {CONTENT.title.main} <span style={{ color: COLORS.accent }}>{CONTENT.title.highlight}</span>
          </h1>
          <p className={STYLES.header.subtitle}>{CONTENT.subtitle}</p>
        </div>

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
