import { Section } from '@/components/section';
import { Card, CardBody } from '@nextui-org/react';
import { MdLocationOn, MdEmail } from 'react-icons/md';
import { Text } from '@/components/common/text';
import { Button } from '@/components/common/button';
import { CustomButtonColor } from '@/components/common/button/enums';
import { getPageContent } from './get-page-content/get-page-content';
import { ContactForm } from './form';
import { SanityImage } from '@/components/sanity-image';

const OFFICES = [
  {
    id: 'international',
    name: 'Capacare International',
    address: ['c/o Dr. Håkon Bolkan', 'St-Olavs Hospital', 'Kirurgisk avdeling', 'Postboks 3250 Sluppen', 'N-7006 Trondheim', 'Norway'],
    email: 'post@capacare.org',
  },
  {
    id: 'netherlands',
    name: 'Capacare Netherlands',
    details: ['SBI: 94996', 'For more information on Capacare NL:'],
    ctaButton: {
      text: 'Official launch of Capacare Netherlands',
      href: '#',
    },
    email: 'capacarenetherlands@capacare.org',
  },
];

const Contact = async () => {
  const result = await getPageContent();
  const { contactForm, contactSubtitle, contactTitle, featuredImage } = result;

  return (
    <>
      <Section
        sectionTitleVariant="h1"
        sectionTitle={contactTitle}
        sectionSubtitle={contactSubtitle}
        isTopSection={true}
        centerText={true}
        highlightWordsFromEnd={1}
      >
        <div className="content-container">
          <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
            {/* Left Column - Image */}
            <div className="relative hidden h-full xl:block">
              <div className="absolute inset-0">
                {featuredImage ? (
                  <SanityImage
                    imageAsset={featuredImage.image}
                    imageAlt={featuredImage.alt}
                    className="h-full w-full rounded-lg object-cover shadow-md"
                    height="100%"
                    width="100%"
                  />
                ) : (
                  <></>
                )}
              </div>
            </div>

            {/* Right Column - Content */}
            <div className="space-y-8">
              {OFFICES.map((office) => (
                <Card key={office.id} className="border border-gray-100 bg-white shadow-lg transition-all duration-300">
                  <CardBody className="p-4 sm:p-6">
                    <div className="mb-6 flex items-center gap-3">
                      <div className="flex-shrink-0 rounded-full bg-black/10 p-2">
                        <MdLocationOn className="h-5 w-5 text-primary-500" />
                      </div>
                      <Text variant="h4">{office.name}</Text>
                    </div>
                    <div className="mb-8 rounded-lg bg-gray-50/80 p-4">
                      {office.address ? (
                        office.address.map((line, index) => <p key={index}>{line}</p>)
                      ) : (
                        <>
                          {office.details.map((detail, index) => (
                            <Text variant="p" key={index} className="mb-4">
                              {detail}
                            </Text>
                          ))}
                          <Button color={CustomButtonColor.Primary} radius="full" iconSize="sm" isIconOnly className="w-full">
                            {office.ctaButton.text}
                          </Button>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-shrink-0 rounded-full bg-black/10 p-2">
                        <MdEmail className="h-5 w-5 text-black" />
                      </div>
                      <a
                        href={`mailto:${office.email}`}
                        className="break-all text-primary-500 transition-all duration-300 hover:underline sm:break-normal"
                      >
                        {office.email}
                      </a>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Contact form Section */}
      {contactForm && (
        <Section
          sectionTitleVariant="h2"
          backgroundColor="secondary"
          sectionTitle="Got Questions?"
          sectionSubtitle="We are excited to hear from you and ready to help with any questions you may have"
          highlightWordsFromEnd={1}
        >
          <ContactForm form={contactForm} />
        </Section>
      )}
    </>
  );
};

export default Contact;
