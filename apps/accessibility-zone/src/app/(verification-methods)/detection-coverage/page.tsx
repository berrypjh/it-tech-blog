import { getServerLocale } from '@it-tech-blog/preferences/server';

import { DetectionCoveragePage } from '@/components/verification-methods/detection-coverage/DetectionCoveragePage';

const metadata = {
  ko: {
    title: 'Lint · DOM 검사 · 브라우저 검사 · 사용자 평가의 탐지 범위 — A11y Lab',
    description:
      '한 제보를 두고 정적 검사, DOM 조회, 실제 브라우저 검사, 수동 점검, 보조기술, 당사자 평가가 각각 무엇을 찾고 무엇을 놓치는지 견주는 페이지.',
  },
  en: {
    title: 'What lint, DOM checks, browser checks, and user evaluation can detect — A11y Lab',
    description:
      'Comparing what static checks, DOM queries, real browser checks, manual review, assistive technology, and evaluation with disabled users each find and miss for one report.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <DetectionCoveragePage locale={await getServerLocale()} />;

export default Page;
