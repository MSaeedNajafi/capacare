import { ContentCard } from '@/components/tabs/content';
import { DefaultList } from '@/sanity/components/portable-text/list-item';

const WHAT_WE_OFFER = [
  'A post-graduate training in surgery and obstetrics/gynecology lasting 2 years',
  'The candidates will be exposed to rotating teams of international surgeons across several training entities throughout Sierra Leone',
  'CHO´s will acquire basic skills in lifesaving surgery. MDs will also acquire skills in advanced surgery',
  'The candidates are expected to take part in all relevant daily work of the assigned training entity as a part of the "on-the job" training. The job description will include in- and out-patient , ward rounds, on-calls, operating theater and teaching to colleges and other health cadres',
  'Initial 6-9 months at Masanga Hospital in international and stimulating environment',
  'Free housing or housing allowance',
  '1 month annual paid leave',
  'Salary for Medical Doctors according to national regulations',
  'CapaCare in collaboration with the MOHS aims to award the candidates that who successfully complete the program and pass examinations with a Pos',
];

export const WhatWeOffer = () => {
  const content = <DefaultList items={WHAT_WE_OFFER} />;
  return <ContentCard customContent={content} />;
};
