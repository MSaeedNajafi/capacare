import { Button } from '@/components/common/button';
import { Text } from '@/components/common/text';
import { Section } from '@/components/section';
import { Card, CardBody, CardHeader, CardFooter, Chip, Avatar } from '@nextui-org/react';
import Image from 'next/image';
import { FaAngleRight } from 'react-icons/fa6';

export default function Home() {
  return (
    <div>
      <Text variant="h1">Home Page</Text>
      <Text variant="h2" className="mt-12">
        Under Construction
      </Text>

      <Section sectionTitle="The Latest News" sectionTitleVariant="h2" sectionSubtitle="Catch up on the latest news" sectionSubtitleVariant="p">
        <Card
          classNames={{
            base: 'flex flex-row p-6',
            header: 'p-0',
            body: 'p-0',
            footer: 'flex gap-4 p-0 overflow-visible',
          }}
        >
          <div className="overflow-hidden rounded-lg">
            {/* Replace with Sanity image component */}
            <Image src="https://placehold.co/240x200" alt="placeholder" width={240} height={200} />
          </div>

          <section className="w-full py-1 pl-6">
            <CardHeader>
              <Text variant="h5">Card Title</Text>
            </CardHeader>

            <CardBody>
              <Text variant="p">Card Body</Text>
            </CardBody>

            <CardFooter>
              <Chip variant="flat" color="success" radius="sm">
                <Text variant="span" className="text-sm font-bold">
                  November 7th, 2023
                </Text>
              </Chip>

              <div className="flex gap-4">
                <Avatar
                  classNames={{
                    base: 'bg-danger-100 border-solid border-2 border-danger',
                    icon: 'text-danger-200',
                  }}
                  showFallback
                  size="sm"
                  // TODO:AP - Add correct source
                  src=""
                />

                <Text variant="span">Author Name</Text>
              </div>

              <Button isIconOnly className="ml-auto bg-primary-100 hover:bg-primary-300">
                <FaAngleRight className="text-primary" />
              </Button>
            </CardFooter>
          </section>
        </Card>
      </Section>
    </div>
  );
}
