import { Section } from '@/components/section';
import { TrainerTabsContent } from './tabs-content';
import { getPageContent } from '@/app/(routes)/become-a-trainer/get-page-content/get-page-content';
import { ContactForm } from '@/components/form';

const BecomeTrainer = async () => {
  const { becomeTrainerTitle, becomeTrainerSubtitle, applicationSectionTitle, applicationSectionSubtitle, applicationForm } = await getPageContent();

  return (
    <>
      {/* Information Section */}
      <Section
        sectionTitleVariant="h1"
        sectionTitle={becomeTrainerTitle}
        sectionSubtitle={becomeTrainerSubtitle}
        isTopSection={true}
        centerText={true}
        highlightWordsFromEnd={1}
      >
        <div className="centered-header-section">
          <div className="mx-auto max-w-7xl">
            <TrainerTabsContent />
          </div>
        </div>
      </Section>

      {/* Application form Section */}
      {applicationForm && (
        <Section
          sectionTitleVariant="h2"
          backgroundColor="secondary"
          sectionTitle={applicationSectionTitle}
          sectionSubtitle={applicationSectionSubtitle}
          highlightWordsFromEnd={1}
        >
          <ContactForm form={applicationForm} />
        </Section>
      )}
    </>
  );
};

export default BecomeTrainer;
