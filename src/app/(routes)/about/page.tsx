import { CustomButtonColor } from '@/components/common/button/enums';
import { GradientText } from '@/components/common/gradient-text';
import { Text } from '@/components/common/text';
import { Section } from '@/components/section';
import { TwoColumnLayout } from '@/components/two-columns-section';
import { FaMedkit, FaUserMd, FaCreditCard } from 'react-icons/fa';
import { getPageContent } from '@/app/(routes)/about/get-page-content/get-page.content';
import Link from 'next/link';
import { AnnualReports } from './annualReports';
import { Button } from '@/components/common/button';
import { AbouTabContent } from './tabs-content';

const aspect_ratio = 1,
  size = 15;

const random = `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since
the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five
centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of
Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of
Lorem Ipsum.`;

export default async function About() {
  const result = await getPageContent();
  const { title, subtitle, AnnualReportsSectionTitle, AnnualReportsSectionSubtitle, annualReports } = result;
  // await new Promise((resolve) => setTimeout÷(resolve, 1000));

  // console.log('result -->  ', result);

  const items = [
    { icon: FaMedkit, title: 'Become A student', text: 'Join our surgical training program', url: 'https://www.w3schools.com/' },
    {
      icon: FaUserMd,
      title: 'Become A Trainer',
      text: 'Do you wish to help with our surgical training program?',
      url: 'https://www.w3schools.com/',
    },
    { icon: FaCreditCard, title: 'make a donation', text: 'Support our work', url: 'https://www.w3schools.com/' },
  ];

  return (
    <>
      {/* <Section sectionTitle={title} sectionSubtitle={subtitle} sectionTitleVariant="h2">
        <></>
      </Section> */}
      <Section
        childrenClassName="flex flex-col items-center"
        sectionTitle="What We Do"
        sectionTitleVariant="h1"
        sectionSubtitle="CapaCare is a non-profit humanitarian organization."
        isTopSection={true}
        centerText={true}
        highlightWordsFromEnd={1}
      >
        <div className="mt-16">
          <TwoColumnLayout
            childrenClassName="pb-20"
            leftContent={
              <div>
                <Text variant={'h3'}>
                  We are a{' '}
                  <GradientText variant="span" gradientColors={['red', 'red']}>
                    non profit
                  </GradientText>
                </Text>
                <Text className="mb-6">
                  CapaCare is a non-profit humanitarian organization dedicated to medical education and training in developing countries.
                </Text>
                <Button color={CustomButtonColor.Primary} size="md">
                  Join us now
                </Button>
              </div>
            }
            rightContent={
              <img
                src="https://capacare.org/wp-content/uploads/2016/12/2013Masanga_STP_07_mail-1024x768.jpg"
                alt="Services illustration"
                className="rounded-md shadow-lg"
              />
            }
          />

          {/* <TwoColumnLayout
            leftContent={
              <img
                src="https://capacare.org/wp-content/uploads/2016/12/Serabu_Alieu-F.Mansary-in-surgery01.jpg"
                alt="Services illustration"
                className="rounded-md shadow-lg"
              />
            }
            rightContent={
              <div>
                <Text variant={'h3'}>
                  DEVELOPING LOCAL HUMAN{' '}
                  <GradientText variant="span" gradientColors={['red', 'red']}>
                    CAPACITY FOR HEALTH
                  </GradientText>
                </Text>
                <Text className="mb-6">
                  Taskshifting is “…the rational redistribution of tasks among health workforce teams. Specific tasks are moved, where appropriate,
                  from highly qualified health workers to health workers with shorter training and fewer qualifications in order to make more
                  efficient use of the available human resources for health”(WHO 2008). There are obvious needs for innovative strategies to address
                  the huge unmet needs for surgery in rural parts of low-income countries. Task shifting in surgery and obstetrics has proved it self
                  a safe and cost-effective strategy to increase availability of health services in rural areas and are recommended by the WHO. Link
                  to guidelines found here.
                </Text>
              </div>
            }
          /> */}
        </div>
      </Section>

      <Section
        backgroundColor="secondary"
        sectionTitle="DEVELOPING LOCAL HUMAN CAPACITY FOR HEALTH"
        sectionTitleVariant="h3"
        sectionSubtitle="CapaCare is a non-profit humanitarian organization."
        isTopSection={true}
      >
        <div className="content-container">
          <div className="mx-auto max-w-7xl">
            <AbouTabContent />
          </div>
        </div>
      </Section>

      <Section
        backgroundColor="background"
        sectionTitle={AnnualReportsSectionTitle}
        sectionTitleVariant="h2"
        sectionSubtitle={AnnualReportsSectionSubtitle}
      >
        <AnnualReports annualReports={annualReports} />
      </Section>
    </>
  );
}
