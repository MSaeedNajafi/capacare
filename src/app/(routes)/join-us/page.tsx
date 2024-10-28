'use client';

import { Section } from '@/components/section';
import { MdArrowForward } from 'react-icons/md';
import { useState } from 'react';
import { ImageTransition } from '@/app/(routes)/join-us/transition-image';
import { JoinTabs } from './tabs';
import { TAB_IMAGES } from './constants';

const Join = () => {
  const [selectedTab, setSelectedTab] = useState('who-we-need');

  const handleTabChange = (key: string) => {
    setSelectedTab(key);
  };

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

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ImageTransition currentImageUrl={TAB_IMAGES[selectedTab as keyof typeof TAB_IMAGES]} />

          <JoinTabs selectedTab={selectedTab} onTabChange={handleTabChange} />

          {/* Call to Action Button */}
          <div className="mt-12 text-center">
            <a
              href="mailto:post@capacare.org"
              className="group inline-flex items-center gap-2 rounded-full bg-[#D84A4A] px-8 py-4 text-white transition-all duration-300 hover:bg-[#0B1F3A]"
            >
              <span className="font-medium">Apply as a Volunteer</span>
              <MdArrowForward className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Join;
