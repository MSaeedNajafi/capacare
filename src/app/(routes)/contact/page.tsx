import { Section } from '@/components/section';
import { Card, CardBody } from '@nextui-org/react';
import { MdLocationOn, MdEmail } from 'react-icons/md';
import { Text } from '@/components/common/text';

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
    blur: 'absolute -inset-1 rounded-lg bg-gradient-to-r from-[#D84A4A]/20 via-[#0B1F3A]/20 to-[#0B1F3A]/20 opacity-75 blur',
    image: 'relative h-[300px] w-full rounded-lg object-cover shadow-md sm:h-[450px] lg:h-full',
  },
  offices: {
    wrapper: 'lg:w-1/2',
    grid: 'grid gap-8',
    card: 'border border-gray-100 bg-white shadow-lg transition-all duration-300 hover:shadow-xl',
    cardBody: 'p-4 sm:p-6',
    titleWrapper: 'mb-6 flex items-center gap-3',
    iconWrapper: {
      location: 'flex-shrink-0 rounded-full bg-[#D84A4A]/10 p-2',
      email: 'flex-shrink-0 rounded-full bg-[#0B1F3A]/10 p-2',
    },
    icon: {
      location: 'h-5 w-5 text-[#D84A4A]',
      email: 'h-5 w-5 text-[#0B1F3A]',
    },
    title: 'text-xl font-semibold tracking-tight text-[#0B1F3A] sm:text-2xl',
    content: 'mb-8 rounded-lg bg-gray-50/80 p-4 text-sm text-gray-600 sm:text-base',
    button:
      'inline-block w-full rounded-full bg-[#D84A4A] px-4 py-2 text-center text-white transition-all duration-300 hover:bg-[#0B1F3A] sm:w-auto sm:px-6',
    email: {
      wrapper: 'flex items-center gap-3',
      link: 'break-all text-[#D84A4A] transition-all duration-300 hover:text-[#0B1F3A] hover:underline sm:break-normal',
    },
  },
};

const Contact = () => {
  return (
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
            <div className={STYLES.mainImage.blur}></div>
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
                            <p key={index} className="mb-4">
                              {detail}
                            </p>
                          ))}
                          <a href={office.ctaButton.href} className={STYLES.offices.button}>
                            {office.ctaButton.text}
                          </a>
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
  );
};

export default Contact;
