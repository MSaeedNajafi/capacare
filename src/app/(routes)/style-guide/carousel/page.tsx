'use client';

import { KeenSliderExampleCarousel, CarouselOptions } from '@/components/common/carousels/keen-slider-example-carousel';
import { Checkbox } from '@nextui-org/checkbox';
import { Slider, SliderValue } from '@nextui-org/react';
import { DOMAttributes } from '@nextui-org/system';
import React, { useState } from 'react';
import './page.scss';

interface PageState {}

export default function Page() {
  const initialText = 'This is the initial section text';
  const [sectionText, setSectionText] = useState(initialText);
  const updateSectionText = (text: string) => {
    const textToUpdate = text ? text : initialText;
    setSectionText(textToUpdate);
  };

  const [carouselOptions, setCarouselOptions] = useState<CarouselOptions>({
    imageCss: '',
    showArrowsOutsideFrame: false,
    showDotButtons: false,
  });
  const [pageState, setPageState] = useState<PageState>();

  const handleButtonsCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCarouselOptions({
      ...carouselOptions,
      showDotButtons: event.target.checked,
    });
  };

  const handleArrowsCheckboxChange = (event: any) => {
    setCarouselOptions({
      ...carouselOptions,
      showArrowsOutsideFrame: event.target.checked,
    });
  };

  const handleCustomCssCheckboxChange = (event: any) => {
    setCarouselOptions({
      ...carouselOptions,
      imageCss: event.target.checked ? 'custom-image' : '',
    });
  };

  const handleVisibleSlidesChange = (value: SliderValue) => {
    const newValue = value as number;
    setCarouselOptions({ ...carouselOptions, visibleSlides: newValue });
  };

  return (
    <div className={'container mx-auto bg-content2 p-4'}>
      <section className="mb-3.5">
        <h2>Options</h2>

        <div className="w-full">
          <form className="mb-4 rounded bg-white px-8 pb-8 pt-6 shadow-md">
            <div className="mb-6">
              <Checkbox checked={carouselOptions.showDotButtons} onChange={handleButtonsCheckboxChange}>
                Show Dots
              </Checkbox>
            </div>
            <div className="mb-6">
              <Checkbox checked={carouselOptions.showArrowsOutsideFrame} onChange={handleArrowsCheckboxChange}>
                Show buttons outside
              </Checkbox>
            </div>
            <div className="mb-6">
              <Checkbox checked={!!carouselOptions.imageCss} onChange={handleCustomCssCheckboxChange}>
                Custom Image CSS
              </Checkbox>
            </div>
            <div className="mb-6">
              <Slider
                label="Visible slides"
                step={1}
                maxValue={6}
                minValue={0}
                defaultValue={0}
                className="max-w-md"
                renderValue={(props: DOMAttributes<HTMLOutputElement>) => {
                  return !carouselOptions.visibleSlides ? 'auto' : carouselOptions.visibleSlides;
                }}
                onChange={handleVisibleSlidesChange}
              />
            </div>
          </form>
        </div>
      </section>

      <section>
        <h2></h2>
        <KeenSliderExampleCarousel
          slides={[
            {
              imageUrl: 'https://www.architectdirect.nl/wp-content/uploads/2020/02/anwb-w760.jpeg',
              text: `<div className="px-6 py-4">
            <div class="font-bold text-xl mb-2">Image 1 with html</div>
            <p class="text-gray-700 text-base">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia, nulla! Maiores et perferendis
              eaque, exercitationem praesentium nihil.
            </p>
          </div>
          <div class="px-6 pt-4 pb-2">
            <span
              class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">#photography</span>
            <span
              class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">#travel</span>
            <span
              class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">#winter</span>
          </div>`,
              displayCallback: updateSectionText,
            },
            {
              imageUrl: 'https://thewowstyle.com/wp-content/uploads/2015/01/nature-images-6.jpg',
              text: 'Image 2',
              displayCallback: updateSectionText,
            },
            {
              imageUrl: 'https://thewowstyle.com/wp-content/uploads/2015/01/images-of-nature-4.jpg',
              text: `<div className="px-6 py-4">
            <div class="font-bold text-xl mb-2">Image 3 with html</div>
            <p class="text-gray-700 text-base">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia, nulla! Maiores et perferendis
              eaque, exercitationem praesentium nihil.
            </p>
          </div>
          <div class="px-6 pt-4 pb-2">
            <span
              class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">#photography</span>
            <span
              class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">#travel</span>
            <span
              class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">#winter</span>
          </div>`,
              displayCallback: updateSectionText,
            },
            {
              imageUrl: 'https://thewowstyle.com/wp-content/uploads/2015/01/images-of-nature-4.jpg',
              text: 'Image 4',
              displayCallback: updateSectionText,
            },
            { imageUrl: 'https://thewowstyle.com/wp-content/uploads/2015/01/images-of-nature-4.jpg' },
            { imageUrl: 'https://thewowstyle.com/wp-content/uploads/2015/01/images-of-nature-4.jpg' },
            { imageUrl: 'https://thewowstyle.com/wp-content/uploads/2015/01/images-of-nature-4.jpg' },
            { imageUrl: 'https://thewowstyle.com/wp-content/uploads/2015/01/images-of-nature-4.jpg' },
            { imageUrl: 'https://thewowstyle.com/wp-content/uploads/2015/01/images-of-nature-4.jpg' },
          ]}
          // options={{ showDotButtons: true, showButtonsOutsideFrame: true, imageCss: 'demo-image1' }}
          options={carouselOptions}
        />
        <div className="h-40 max-w-sm overflow-hidden rounded p-4 shadow-lg">
          <div dangerouslySetInnerHTML={{ __html: sectionText }}></div>
        </div>
      </section>
    </div>
  );
}
