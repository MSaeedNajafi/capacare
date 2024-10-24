import { Section } from '@/components/section';
import { Card, CardBody } from '@nextui-org/react';
import { MdLocationOn, MdEmail } from 'react-icons/md';

const Contact = () => {
  return (
    <Section verticalPadding={false}>
      <div className="min-h-screen bg-white pb-16 lg:pt-16">
        {/* Header with animation */}
        <div className="mb-12 text-center">
          <h1 className="mb-3 text-4xl font-bold text-[#0B1F3A] sm:text-5xl">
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
            className="relative h-[300px] w-full rounded-lg object-cover shadow-lg sm:h-[450px]"
          />
        </div>

        {/* Contact Information Grid - Removed px-4 to match image width */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* International Office */}
          <Card className="border border-gray-100 bg-white shadow-lg transition-all duration-300 hover:shadow-xl">
            <CardBody className="p-4 sm:p-6">
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="rounded-full bg-[#D84A4A]/10 p-2">
                  <MdLocationOn className="h-6 w-6 text-[#D84A4A]" />
                </div>
                <h2 className="text-xl font-semibold tracking-tight text-[#0B1F3A] sm:text-2xl">Capacare International</h2>
              </div>
              <div className="mb-8 rounded-lg bg-gray-50/80 p-4 text-sm text-gray-600 sm:text-base">
                <p>c/o Dr. Håkon Bolkan</p>
                <p>St-Olavs Hospital</p>
                <p>Kirurgisk avdeling</p>
                <p>Postboks 3250 Sluppen</p>
                <p>N-7006 Trondheim</p>
                <p>Norway</p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="rounded-full bg-[#0B1F3A]/10 p-2">
                  <MdEmail className="h-5 w-5 text-[#0B1F3A]" />
                </div>
                <a
                  href="mailto:post@capacare.org"
                  className="break-all text-[#D84A4A] transition-all duration-300 hover:text-[#0B1F3A] hover:underline sm:break-normal"
                >
                  post@capacare.org
                </a>
              </div>
            </CardBody>
          </Card>

          {/* Netherlands Office */}
          <Card className="border border-gray-100 bg-white shadow-lg transition-all duration-300 hover:shadow-xl">
            <CardBody className="p-4 sm:p-6">
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="rounded-full bg-[#D84A4A]/10 p-2">
                  <MdLocationOn className="h-6 w-6 text-[#D84A4A]" />
                </div>
                <h2 className="text-xl font-semibold tracking-tight text-[#0B1F3A] sm:text-2xl">Capacare Netherlands</h2>
              </div>
              <div className="mb-8 rounded-lg bg-gray-50/80 p-4 text-sm text-gray-600 sm:text-base">
                <p className="mb-4">SBI: 94996</p>
                <p className="mb-4">For more information on Capacare NL:</p>
                <a
                  href="#"
                  className="inline-block w-full rounded-full bg-[#D84A4A] px-4 py-2 text-center text-white transition-all duration-300 hover:bg-[#0B1F3A] sm:w-auto sm:px-6"
                >
                  Official launch of Capacare Netherlands
                </a>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="rounded-full bg-[#0B1F3A]/10 p-2">
                  <MdEmail className="h-5 w-5 text-[#0B1F3A]" />
                </div>
                <a
                  href="mailto:capacarenetherlands@capacare.org"
                  className="break-all text-[#D84A4A] transition-all duration-300 hover:text-[#0B1F3A] hover:underline sm:break-normal"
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
