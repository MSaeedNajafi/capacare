import { Section } from '@/components/section';
import { Card, CardBody } from '@nextui-org/react';
import { MdLocationOn, MdEmail } from 'react-icons/md';

const CONTENT = {
  header: {
    title: 'Get in',
    highlightedText: 'Touch',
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

const Contact = () => {
  return (
    <Section verticalPadding={false}>
      <div className="min-h-screen bg-white pb-16 lg:pt-16">
        {/* Header with animation */}
        <div className="mb-12 text-center">
          <h1 className="mb-3 text-4xl font-bold text-[#0B1F3A] sm:text-5xl">
            {CONTENT.header.title} <span className="text-[#D84A4A]">{CONTENT.header.highlightedText}</span>
          </h1>
          <p className="text-gray-600">{CONTENT.header.subtitle}</p>
        </div>

        {/* Main Image with modern styling */}
        <div className="relative mb-16">
          <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-[#D84A4A]/20 via-[#0B1F3A]/20 to-[#0B1F3A]/20 opacity-75 blur"></div>
          <img
            src={CONTENT.mainImage.src}
            alt={CONTENT.mainImage.alt}
            className="relative h-[300px] w-full rounded-lg object-cover shadow-lg sm:h-[450px]"
          />
        </div>

        {/* Contact Information Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {OFFICES.map((office) => (
            <Card key={office.id} className="border border-gray-100 bg-white shadow-lg transition-all duration-300 hover:shadow-xl">
              <CardBody className="p-4 sm:p-6">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex-shrink-0 rounded-full bg-[#D84A4A]/10 p-2">
                    <MdLocationOn className="h-5 w-5 text-[#D84A4A]" />
                  </div>
                  <h2 className="text-xl font-semibold tracking-tight text-[#0B1F3A] sm:text-2xl">{office.name}</h2>
                </div>
                <div className="mb-8 rounded-lg bg-gray-50/80 p-4 text-sm text-gray-600 sm:text-base">
                  {office.address ? (
                    office.address.map((line, index) => <p key={index}>{line}</p>)
                  ) : (
                    <>
                      {office.details.map((detail, index) => (
                        <p key={index} className="mb-4">
                          {detail}
                        </p>
                      ))}
                      <a
                        href={office.ctaButton.href}
                        className="inline-block w-full rounded-full bg-[#D84A4A] px-4 py-2 text-center text-white transition-all duration-300 hover:bg-[#0B1F3A] sm:w-auto sm:px-6"
                      >
                        {office.ctaButton.text}
                      </a>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 rounded-full bg-[#0B1F3A]/10 p-2">
                    <MdEmail className="h-5 w-5 text-[#0B1F3A]" />
                  </div>
                  <a
                    href={`mailto:${office.email}`}
                    className="break-all text-[#D84A4A] transition-all duration-300 hover:text-[#0B1F3A] hover:underline sm:break-normal"
                  >
                    {office.email}
                  </a>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Contact;
