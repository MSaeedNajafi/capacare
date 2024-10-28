import { Section } from '@/components/section';
import { Card, CardBody } from '@nextui-org/react';
import { Payment } from './payment';

const Donation = () => {
  return (
    <Section verticalPadding={false}>
      <div className="min-h-screen bg-white pb-16 lg:pt-16">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-3 text-5xl font-bold text-[#0B1F3A]">
            Make a <span className="text-[#D84A4A]">Difference</span>
          </h1>
          <p className="text-gray-600">Support our mission to build medical capacity where it is needed most</p>
        </div>

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
          {/* Left Column */}
          <div className="space-y-8">
            <Payment />

            {/* Bank Transfer Card */}
            <Card className="border border-gray-100 bg-white shadow-lg transition-all duration-300 hover:shadow-xl">
              <CardBody className="p-4 sm:p-6">
                <h2 className="mb-6 text-2xl font-bold text-[#0B1F3A]">Bank transfer:</h2>

                {/* Norway Details */}
                <div className="mb-6 rounded-lg border-2 border-gray-200 bg-gray-50/50 p-4">
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[#0B1F3A]">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D84A4A]/10 text-[#D84A4A]">NO</span>
                    CapaCare Norway
                  </h3>
                  <div className="space-y-3 text-sm text-gray-600 sm:text-base">
                    <div className="flex flex-col space-y-1 sm:flex-row sm:items-center sm:gap-3 sm:space-y-0">
                      <span className="font-medium sm:w-32">Account number:</span>
                      <span className="w-full rounded-md bg-white px-3 py-2 font-mono">1503.03.69642</span>
                    </div>
                    <div className="flex flex-col space-y-1 sm:flex-row sm:items-center sm:gap-3 sm:space-y-0">
                      <span className="font-medium sm:w-32">IBAN:</span>
                      <span className="w-full overflow-x-auto rounded-md bg-white px-3 py-2 font-mono">NO6515030369642</span>
                    </div>
                    <div className="flex flex-col space-y-1 sm:flex-row sm:items-center sm:gap-3 sm:space-y-0">
                      <span className="font-medium sm:w-32">BIC (Swift):</span>
                      <span className="w-full rounded-md bg-white px-3 py-2 font-mono">DNBANOKXXXX</span>
                    </div>
                  </div>
                </div>

                <div className="my-6 h-px bg-gradient-to-r from-[#D84A4A]/20 via-[#0B1F3A]/20 to-transparent"></div>

                {/* Netherlands Details */}
                <div className="rounded-lg border-2 border-gray-200 bg-gray-50/50 p-4">
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[#0B1F3A]">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D84A4A]/10 text-[#D84A4A]">NL</span>
                    CapaCare Netherlands
                  </h3>
                  <div className="space-y-3 text-sm text-gray-600 sm:text-base">
                    <div className="flex flex-col space-y-1 sm:flex-row sm:items-center sm:gap-3 sm:space-y-0">
                      <span className="font-medium sm:w-32">IBAN:</span>
                      <span className="w-full overflow-x-auto rounded-md bg-white px-3 py-2 font-mono">NL12TRIO0320099628</span>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Right Column - Image */}
          <div className="relative hidden h-full xl:block">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#D84A4A]/20 via-[#0B1F3A]/20 to-[#0B1F3A]/20 opacity-75 blur"></div>
            <img
              src="/placeholders/hero/dummy-hero-1.jpg"
              alt="Medical professionals at work"
              className="h-full w-full rounded-lg object-cover shadow-lg"
            />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Donation;
