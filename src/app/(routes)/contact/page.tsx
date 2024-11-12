import { Section } from '@/components/section';
import { Card, CardBody } from '@nextui-org/react';
import { MdLocationOn, MdEmail } from 'react-icons/md';
import { Text } from '@/components/common/text';
import { Button } from '@/components/common/button';
import { CustomButtonColor } from '@/components/common/button/enums';
import { getPageContent } from './get-page-content/get-page-content';
import { ContactForm } from './form';

const CONTENT = {
  header: {
    title: 'Get in Touch',
    subtitle: 'We are here to help and answer any questions you might have',
  },
  mainImage: {
    src: '/contact/get-in-touch.jpg',
    alt: 'Medical professionals in surgical attire',
  },
};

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

const STYLES = {
  container: 'content-container',
  contentWrapper: 'lg:flex lg:gap-8',
  mainImage: {
    wrapper: 'relative mb-16 lg:mb-0 lg:w-1/2',
    image: 'relative h-[300px] w-full rounded-lg object-cover shadow-md sm:h-[450px] lg:h-full',
  },
  offices: {
    wrapper: 'lg:w-1/2',
    grid: 'grid gap-8',
    card: 'border border-gray-100 bg-white shadow-lg',
    cardBody: 'p-4 sm:p-6',
    titleWrapper: 'mb-6 flex items-center gap-3',
    iconWrapper: {
      location: 'flex-shrink-0 rounded-full bg-black/10 p-2',
      email: 'flex-shrink-0 rounded-full bg-black/10 p-2',
    },
    icon: {
      location: 'h-5 w-5 text-primary-500',
      email: 'h-5 w-5 text-black',
    },
    title: 'text-xl font-semibold sm:text-2xl',
    content: 'mb-8 rounded-lg bg-gray-50/80 p-4',
    button: 'w-full',
    email: {
      wrapper: 'flex items-center gap-3',
      link: 'break-all text-primary-500 transition-all duration-300 hover:text-primary-200 hover:underline sm:break-normal',
    },
  },
};

const Contact = async () => {
  const result = await getPageContent();
  const { contactForm } = result;

  return (
    <>
      <Section
        sectionTitleVariant="h1"
        sectionTitle={CONTENT.header.title}
        sectionSubtitle={CONTENT.header.subtitle}
        isTopSection={true}
        centerText={true}
        highlightWordsFromEnd={1}
      >
        <div className={STYLES.container}>
          <div className={STYLES.contentWrapper}>
            {/* Main Image */}
            <div className={STYLES.mainImage.wrapper}>
              <img src={CONTENT.mainImage.src} alt={CONTENT.mainImage.alt} className={STYLES.mainImage.image} />
            </div>

            {/* Contact Information */}
            <div className={STYLES.offices.wrapper}>
              <div className={STYLES.offices.grid}>
                {OFFICES.map((office) => (
                  <Card key={office.id} className={STYLES.offices.card}>
                    <CardBody className={STYLES.offices.cardBody}>
                      <div className={STYLES.offices.titleWrapper}>
                        <div className={STYLES.offices.iconWrapper.location}>
                          <MdLocationOn className={STYLES.offices.icon.location} />
                        </div>
                        <Text variant="h4">{office.name}</Text>
                      </div>
                      <div className={STYLES.offices.content}>
                        {office.address ? (
                          office.address.map((line, index) => <p key={index}>{line}</p>)
                        ) : (
                          <>
                            {office.details.map((detail, index) => (
                              <Text variant="p" key={index} className="mb-4">
                                {detail}
                              </Text>
                            ))}
                            <Button color={CustomButtonColor.Primary} radius="full" iconSize="sm" isIconOnly className={STYLES.offices.button}>
                              {office.ctaButton.text}
                            </Button>
                          </>
                        )}
                      </div>
                      <div className={STYLES.offices.email.wrapper}>
                        <div className={STYLES.offices.iconWrapper.email}>
                          <MdEmail className={STYLES.offices.icon.email} />
                        </div>
                        <a href={`mailto:${office.email}`} className={STYLES.offices.email.link}>
                          {office.email}
                        </a>
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Contact form Section - Only rendered if contactForm exists */}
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
