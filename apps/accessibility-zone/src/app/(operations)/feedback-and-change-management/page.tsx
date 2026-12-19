import { getServerLocale } from '@it-tech-blog/preferences/server';

import { FeedbackAndChangeManagementPage } from '@/components/operations/feedback-and-change-management/FeedbackAndChangeManagementPage';

const metadata = {
  ko: {
    title: '도움 채널 · 제보 · 개선 이력과 표준 · 플랫폼 변경 관리하기 — A11y Lab',
    description:
      '도움 수단의 일관된 위치와 연락 수단을 구분하고, 표준 · 플랫폼 변경을 재검토 신호로 기록하며, 제보를 접수부터 재개까지 한 기록으로 잇는 페이지.',
  },
  en: {
    title:
      'Managing help channels, reports, improvement history, and changes in standards and platforms — A11y Lab',
    description:
      'Telling the consistent position of help from the means of contact, recording changes in standards and platforms as review signals, and tying a report into one record from receipt to reopening.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <FeedbackAndChangeManagementPage locale={await getServerLocale()} />;

export default Page;
