import { getServerLocale } from '@it-tech-blog/preferences/server';

import { ManualChecksPage } from '@/components/verification-methods/manual-checks/ManualChecksPage';

const metadata = {
  ko: {
    title: '확대 · Reflow · 대비 · 모션 · 터치 · 콘텐츠를 수동 검사하기 — A11y Lab',
    description:
      '자동 검사가 답하지 못하는 확대, 리플로, 대비, 포커스 표시, 강제 색, 모션, 터치, 콘텐츠의 의미를 사람이 직접 점검하고 기록하는 페이지.',
  },
  en: {
    title: 'Manually checking zoom, reflow, contrast, motion, touch, and content — A11y Lab',
    description:
      'Checking and recording by hand what automated checks cannot answer: zoom, reflow, contrast, focus indication, forced colors, motion, touch, and the meaning of content.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <ManualChecksPage locale={await getServerLocale()} />;

export default Page;
