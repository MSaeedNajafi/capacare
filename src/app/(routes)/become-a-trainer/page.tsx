import { Section } from '@/components/section';
import { TrainerTabsContent } from './tabs-content';
import { Application } from '@/components/application';
import { getPageContent } from '@/app/(routes)/become-a-trainer/get-page-content/get-page-content';

const BecomeTrainer = async () => {
  const { becomeTrainerTitle, becomeTrainerSubtitle } = await getPageContent();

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
        <div className="content-container">
          <div className="mx-auto max-w-7xl">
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
