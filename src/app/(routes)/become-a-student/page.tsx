import { Section } from '@/components/section';
import { TabsContent } from './tabs-content';
import { Application } from '@/components/application';
import { getPageContent } from '@/app/(routes)/become-a-student/get-page-content/get-page-content';

const BecomeStudent = async () => {
  const { becomeStudentTitle, becomeStudentSubtitle } = await getPageContent();

  return (
    <>
      {/* Information Section */}
      <Section
        sectionTitleVariant="h1"
        sectionTitle={becomeStudentTitle}
        sectionSubtitle={becomeStudentSubtitle}
        isTopSection={true}
        centerText={true}
        highlightWordsFromEnd={1}
      >
        <div className="content-container">
          <div className="mx-auto max-w-7xl">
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

export default BecomeStudent;
