import { Section } from '@/components/section';
import { Card, CardBody } from '@nextui-org/react';
import { MdLocationOn, MdEmail } from 'react-icons/md';

const Contact = () => {
  return (
    <Section verticalPadding={false}>
      <div className="min-h-screen bg-white pb-16 lg:pt-16">
        {/* Header with animation */}
        <div className="mb-12 text-center">
          <h1 className="mb-3 text-5xl font-bold text-[#0B1F3A]">
            Get in <span className="text-[#D84A4A]">Touch</span>
          </h1>
          <p className="text-gray-600">We are here to help and answer any questions you might have</p>
        </div>

        {/* Main Image with modern styling */}
        <div className="relative mb-16">
          <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-[#D84A4A]/20 via-[#0B1F3A]/20 to-[#0B1F3A]/20 opacity-75 blur"></div>
          <img
            src="/placeholders/get-in-touch.jpg"
            alt="Medical professionals in surgical attire"
            className="relative h-[450px] w-full rounded-lg object-cover shadow-lg"
          />
        </div>

        {/* Contact Information Grid */}
        <div className="grid gap-8 px-4 md:grid-cols-2 lg:px-0">
          {/* International Office */}
          <Card className="border border-gray-100 bg-white shadow-md transition-all duration-300 hover:shadow-xl">
            <CardBody>
              <div className="mb-6 flex items-center gap-2">
                <div className="rounded-full bg-[#D84A4A]/10 p-2">
                  <MdLocationOn className="h-6 w-6 text-[#D84A4A]" />
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-[#0B1F3A]">Capacare International</h2>
              </div>
              <div className="mb-6 space-y-2 text-gray-600">
                <p>c/o Dr. Håkon Bolkan</p>
                <p>St-Olavs Hospital</p>
                <p>Kirurgisk avdeling</p>
                <p>Postboks 3250 Sluppen</p>
                <p>N-7006 Trondheim</p>
                <p>Norway</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-[#0B1F3A]/10 p-2">
                  <MdEmail className="h-5 w-5 text-[#0B1F3A]" />
                </div>
                <a href="mailto:post@capacare.org" className="text-[#D84A4A] transition-all duration-300 hover:text-[#0B1F3A] hover:underline">
                  post@capacare.org
                </a>
              </div>
            </CardBody>
          </Card>

          {/* Netherlands Office */}
          <Card className="border border-gray-100 bg-white shadow-md transition-all duration-300 hover:shadow-xl">
            <CardBody>
              <div className="mb-6 flex items-center gap-2">
                <div className="rounded-full bg-[#D84A4A]/10 p-2">
                  <MdLocationOn className="h-6 w-6 text-[#D84A4A]" />
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-[#0B1F3A]">Capacare Netherlands</h2>
              </div>
              <div className="mb-6 space-y-4">
                <p className="text-gray-600">SBI: 94996</p>
                <p className="text-gray-600">For more information on Capacare NL:</p>
                <a href="#" className="inline-block rounded-full bg-[#D84A4A] px-6 py-2 text-white transition-all duration-300 hover:bg-[#0B1F3A]">
                  Official launch of Capacare Netherlands
                </a>
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-[#0B1F3A]/10 p-2">
                  <MdEmail className="h-5 w-5 text-[#0B1F3A]" />
                </div>
                <a
                  href="mailto:capacarenetherlands@capacare.org"
                  className="text-[#D84A4A] transition-all duration-300 hover:text-[#0B1F3A] hover:underline"
                >
                  capacarenetherlands@capacare.org
                </a>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
