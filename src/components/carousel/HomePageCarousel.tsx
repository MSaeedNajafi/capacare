'use client';
import { useState, useEffect } from 'react';

import { Carousel } from '@/components/carousel';
import { Text } from '@/components/common/text';
import { Section } from '@/components/section';
import { getBreakpoint } from '@/lib/utils/get-break-point/get-break-point';
import { Modal, ModalContent, ModalHeader, ModalBody, useDisclosure } from '@nextui-org/react';
import { Divider } from '@nextui-org/react';

const subTitle =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ';

export default function HomePageCarousel() {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const [isMobileView, setIsMobileView] = useState(false);

  const [sectionImageUrl, setSectionImageUrl] = useState('');

  const initialText = 'This is the initial section text';
  const [sectionText, setSectionText] = useState(initialText);
  const [imageName, setImageName] = useState('');
  const [imageLocation, setImageLocation] = useState('');
  const [imageDescription, setImageDescription] = useState('');

  const updateSectionContent = (name: string, text: string, location: string, description: string, imageUrl: string) => {
    setImageName(name);
    setSectionText(text);
    setImageLocation(location);
    setImageDescription(description);
    setSectionImageUrl(imageUrl);
  };

  const handleImageLeave = () => {
    // Close the modal when the mouse leaves the image area
    if (isOpen) {
      onClose();
    }
  };

  const mobileSize = getBreakpoint('md');

  useEffect(() => {
    const checkWindowSize = () => {
      if (typeof window !== 'undefined') {
        setIsMobileView(window.innerWidth <= mobileSize);
      }
    };
    checkWindowSize();
    window.addEventListener('resize', checkWindowSize);
    return () => {
      window.removeEventListener('resize', checkWindowSize);
    };
  }, []);

  return (
    <div>
      <Section
        sectionTitle={'Our Sponsors'}
        sectionTitleVariant={'h2'}
        sectionSubtitle={subTitle}
        sectionSubtitleVariant={'p'}
        backGroundColor="secondary"
      >
        <Carousel
          slides={[
            {
              imageUrl: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?fit=crop&w=800&h=800',
              text: 'Image 1 ',

              displayCallback: (text) => {
                if (text) {
                  updateSectionContent(
                    'St. Olavs Hospital',
                    text,
                    'Trondheim, Norway',
                    'St. Olavs University Hospital is the hospital in Trondheim, Norway located at Øya. It is part of St. Olavs Hospital Trust that operates all the hospitals in Sør-Trøndelag and thus indirectly state owned.',
                    'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?fit=crop&w=800&h=800',
                  );
                  onOpen();
                }
              },
            },
            {
              imageUrl: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?fit=crop&w=800&h=800',
              text: 'Image 2 - Burger',
              displayCallback: (text) => {
                if (text) {
                  updateSectionContent(
                    'Burger',
                    text,
                    'Den Haag',
                    'A freshly brewed cup of coffee from Brazil, known for its rich aroma and deep flavors.',
                    'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?fit=crop&w=800&h=800',
                  );
                  onOpen();
                }
              },
            },
            {
              imageUrl: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?fit=crop&w=800&h=800',
              text: 'Image 3 - Dessert',
              displayCallback: (text) => {
                if (text) {
                  updateSectionContent(
                    'Dessert',
                    text,
                    'Den Haag',
                    'A freshly brewed cup of coffee from Brazil, known for its rich aroma and deep flavors.',
                    'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?fit=crop&w=800&h=800',
                  );
                  onOpen();
                }
              },
            },
            {
              imageUrl: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?fit=crop&w=800&h=800',
              text: 'Vegetables 4 - Vegetables',
              displayCallback: (text) => {
                if (text) {
                  updateSectionContent(
                    'Dessert',
                    text,
                    'Den Haag',
                    'A freshly brewed cup of coffee from Brazil, known for its rich aroma and deep flavors.',
                    'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?fit=crop&w=800&h=800',
                  );
                  onOpen();
                }
              },
            },
            {
              imageUrl: 'https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?fit=crop&w=800&h=800',
              text: 'Image 5 - Ice Cream',
              displayCallback: (text) => {
                if (text) {
                  updateSectionContent(
                    'Ice Cream',
                    text,
                    'Den Haag',
                    'A freshly brewed cup of coffee from Brazil, known for its rich aroma and deep flavors.',
                    'https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?fit=crop&w=800&h=800',
                  );
                  onOpen();
                }
              },
            },
            {
              imageUrl: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?fit=crop&w=800&h=800',
              text: 'Image 6 - Nature',
              displayCallback: (text) => {
                if (text) {
                  updateSectionContent(
                    'Nature',
                    text,
                    'Den Haag',
                    'A freshly brewed cup of coffee from Brazil, known for its rich aroma and deep flavors.',
                    'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?fit=crop&w=800&h=800',
                  );
                  onOpen();
                }
              },
            },
            {
              imageUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?fit=crop&w=800&h=800',
              text: 'Image 7 - Waterfall',
              displayCallback: (text) => {
                if (text) {
                  updateSectionContent(
                    'Nature',
                    text,
                    'Den Haag',
                    'A freshly brewed cup of coffee from Brazil, known for its rich aroma and deep flavors.',
                    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?fit=crop&w=800&h=800',
                  );
                  onOpen();
                }
              },
            },
            {
              imageUrl: 'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?fit=crop&w=800&h=800',
              text: 'Image 8 - Bridge',
              displayCallback: (text) => {
                if (text) {
                  updateSectionContent(
                    'Nature',
                    text,
                    'Den Haag',
                    'A freshly brewed cup of coffee from Brazil, known for its rich aroma and deep flavors.',
                    'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?fit=crop&w=800&h=800',
                  );
                  onOpen();
                }
              },
            },
            {
              imageUrl: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?fit=crop&w=800&h=800',
              text: 'Image 9 - Mountain',
              displayCallback: (text) => {
                if (text) {
                  updateSectionContent(
                    'Nature',
                    text,
                    'Den Haag',
                    'A freshly brewed cup of coffee from Brazil, known for its rich aroma and deep flavors.',
                    'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?fit=crop&w=800&h=800',
                  );
                  onOpen();
                }
              },
            },
          ]}
          options={{
            showArrowsOutsideFrame: false,
            showDotButtons: false,
            // visibleSlides: isMobileView ? 1 : 4,
          }}
        />
        <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="3xl" className="z-1000 self-center bg-warning text-warning-foreground">
          <ModalContent>
            {/* <ModalHeader className="flex flex-col gap-1">
              {imageName} - {sectionText}
            </ModalHeader> */}
            <ModalBody>
              <ModalBody>
                <div className="h-full items-start md:flex">
                  <div className="flex-shrink-0 md:w-1/2">{sectionImageUrl && <img src={sectionImageUrl} alt={sectionText} />}</div>

                  <Divider orientation="vertical" className="mx-4 h-full" />

                  <div className="pl-4 md:w-1/2 ">
                    <div className="mb-2 md:flex">
                      <Text className="text-left text-primary md:w-1/3" variant="span">
                        <strong>Name</strong>
                      </Text>
                      <Text className="text-left md:w-2/3">{imageName}</Text>
                    </div>
                    <div className="mb-2 md:flex">
                      <Text className="text-left text-primary md:w-1/3" variant="span">
                        <strong>Location</strong>
                      </Text>
                      <Text className="text-left md:w-2/3">{imageLocation}</Text>
                    </div>
                    <div className="md:flex">
                      <Text className="text-left text-primary md:w-1/3" variant="span">
                        <strong>Description</strong>
                      </Text>
                      <Text className="text-left md:w-2/3">{imageDescription}</Text>
                    </div>
                  </div>
                </div>
              </ModalBody>
            </ModalBody>
          </ModalContent>
        </Modal>
      </Section>
    </div>
  );
}
