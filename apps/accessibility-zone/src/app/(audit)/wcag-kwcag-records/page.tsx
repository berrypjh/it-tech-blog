import { getServerLocale } from '@it-tech-blog/preferences/server';

import { WcagKwcagRecordsPage } from '@/components/audit/wcag-kwcag-records/WcagKwcagRecordsPage';

const metadata = {
  ko: {
    title: 'WCAG와 KWCAG의 판정 · 예외 · 미확인을 각각 기록하기 — A11y Lab',
    description:
      '한 관찰을 WCAG 2.2와 KWCAG 2.2에 따로 대조하고, 증거가 더해질 때 판정 · 예외 · 미확인이 어떻게 달라지는지 기록하는 페이지.',
  },
  en: {
    title: 'Recording verdicts, exceptions, and unknowns separately for WCAG and KWCAG — A11y Lab',
    description:
      'Checking one observation against WCAG 2.2 and KWCAG 2.2 separately and recording how verdict, exception, and unknown change as evidence is added.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <WcagKwcagRecordsPage locale={await getServerLocale()} />;

export default Page;
