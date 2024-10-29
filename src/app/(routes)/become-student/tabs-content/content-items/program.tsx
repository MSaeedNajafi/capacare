import { ContentCard } from '@/components/tabs/content';

const PROGRAM_CONTENT = [
  'CapaCare are in collaboration with the Ministry of Health and Sanitation in Sierra Leone, running a Surgical Training Program with the goal of training Medical Doctors and Community Health Officers to tackle the most common surgical and obstetrical emergencies that without treatment would lead to disability or death.',
  'Basic training are hosted at the Masanga Hospital in Tonkolili District. To ensure sufficient relevant exposure and practice our candidates are also posted on 6 month rotations to a number of partner hospitals throughout Sierra Leone. This also assures access to highly skilled national and international tutors available in the country. After two years of training the students need to pass final exams. For Community Health Officers the training is followed by a one year surgical and obstetrical housemanship.',
  'Two new batches of students are usually accepted annually with training starting in April and October. For updated information and dates see below.',
];

export const Program = () => {
  const content = (
    <div className="space-y-6">
      {PROGRAM_CONTENT.map((paragraph, index) => (
        <p key={index} className="leading-relaxed text-gray-700">
          {paragraph}
        </p>
      ))}
    </div>
  );

  return <ContentCard customContent={content} />;
};
