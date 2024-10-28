import { Section } from '@/components/section';
import { Card, CardBody } from '@nextui-org/react';
import { MdPeople, MdAssignment, MdCardGiftcard } from 'react-icons/md';

const Join = () => {
  return (
    <Section verticalPadding={false}>
      <div className="min-h-screen bg-white pb-16 lg:pt-16">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-3 text-4xl font-bold text-[#0B1F3A] sm:text-5xl">
            Become a <span className="text-[#D84A4A]">Trainer</span>
          </h1>
          <p className="text-gray-600">Join us as a volunteer and make a difference</p>
        </div>

        {/* Main Image with modern styling */}
        <div className="relative mb-16">
          <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-[#D84A4A]/20 via-[#0B1F3A]/20 to-[#0B1F3A]/20 opacity-75 blur"></div>
          <img
            src="/join/join-2.jpg"
            alt="Medical professionals in training"
            className="relative h-[300px] w-full rounded-lg object-cover shadow-lg sm:h-[450px]"
          />
        </div>

        {/* Three Column Grid for Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Who We Need Card */}
          <Card className="border border-gray-100 bg-white shadow-lg transition-all duration-300 hover:shadow-xl">
            <CardBody className="p-4 sm:p-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex-shrink-0 rounded-full bg-[#D84A4A]/10 p-2">
                  <MdPeople className="h-5 w-5 text-[#D84A4A]" />
                </div>
                <h2 className="text-xl font-semibold tracking-tight text-[#0B1F3A] sm:text-2xl">Who We Need</h2>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li>• Surgeons/obstetricians/orthopedic surgeons</li>
                <li>• OT nurses</li>
                <li>• Midwives</li>
                <li>• Anesthetists</li>
                <li>• Gynecologists/oncologists</li>
              </ul>
              <p className="mt-6 text-sm text-gray-600">
                Your main duties will be giving interactive theoretical classes and “hands on” training to Community Health Officers and junior
                Medical Doctors. The curriculum is based on the WHO Integrated Management for Emergency & Essential Surgical Care toolkit. The
                students are supervised on a daily basis by on site resident CapaCare doctors, while visiting volunteer trainers teach individual
                modules that are the building blocks for the curriculum. We are looking for specific trainers to each module.{' '}
              </p>
            </CardBody>
          </Card>

          {/* What We Expect Card */}
          <Card className="border border-gray-100 bg-white shadow-lg transition-all duration-300 hover:shadow-xl">
            <CardBody className="p-4 sm:p-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex-shrink-0 rounded-full bg-[#D84A4A]/10 p-2">
                  <MdAssignment className="h-5 w-5 text-[#D84A4A]" />
                </div>
                <h2 className="text-xl font-semibold tracking-tight text-[#0B1F3A] sm:text-2xl">What We Expect</h2>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li>• Availability in Sierra Leone for at least 3 weeks</li>
                <li>• Affinity with training, teaching and working in a different culture</li>
                <li>• Ability to prepare theoretical classes</li>
                <li>• Flexibility as things might need to be adjusted</li>
                <li>• Valid travel insurance for the period in Sierra Leone</li>
              </ul>
              <div className="mt-6 rounded-lg bg-gray-50/80 p-4">
                <p className="mb-2 font-semibold text-[#0B1F3A]">Required Documents:</p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Passport photographs (x3)</li>
                  <li>• Certified copies of all certificates (x3)</li>
                  <li>• Copy of CV (x3)</li>
                </ul>
              </div>
            </CardBody>
          </Card>

          {/* What We Offer Card */}
          <Card className="border border-gray-100 bg-white shadow-lg transition-all duration-300 hover:shadow-xl md:col-span-2 lg:col-span-1">
            <CardBody className="p-4 sm:p-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex-shrink-0 rounded-full bg-[#D84A4A]/10 p-2">
                  <MdCardGiftcard className="h-5 w-5 text-[#D84A4A]" />
                </div>
                <h2 className="text-xl font-semibold tracking-tight text-[#0B1F3A] sm:text-2xl">What We Offer</h2>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li>• Stimulating environment with highly motivated students</li>
                <li>• Trainers work in teams of 2 or 3</li>
                <li>
                  • Coverage of the following costs:
                  <ul className="ml-4 mt-2 space-y-2">
                    <li>- Transportation to and from training institutions.</li>
                    <li>- Accommodation and meals in Masanga</li>
                    <li>- Expenses related to VISAs, vaccines and malaria prophylaxis</li>
                  </ul>
                </li>

                <li>• We will organize your travel, accomodation and arrange pick up and drop off at Freetown international airport.</li>
                <li>• Instruction manual to optimize your preparation(please read carefully). Teaching materials based on previous lectures.</li>
                <li>• In case a trainers wants to participate again at a later stage there, priority will be given.</li>
                <li>• Debriefing after completion of the teaching module.</li>
              </ul>
            </CardBody>
          </Card>
        </div>

        {/* Call to Action Button */}
        <div className="mt-12 text-center">
          <a
            href="mailto:post@capacare.org"
            className="inline-block rounded-full bg-[#D84A4A] px-8 py-3 text-white transition-all duration-300 hover:bg-[#0B1F3A]"
          >
            Apply as a Volunteer
          </a>
        </div>
      </div>
    </Section>
  );
};

export default Join;
