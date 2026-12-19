import { getServerLocale } from '@it-tech-blog/preferences/server';

import { EvidenceComparisonPage } from '@/components/at-verification/evidence-comparison/EvidenceComparisonPage';

const metadata = {
  ko: {
    title: '음성 문장 차이와 의미 · 상태 · 과업 실패를 구분해 기록하기 — A11y Lab',
    description:
      '두 조건의 증거를 실행 근거 · 과업 결과 · 차이의 세 축으로 나눠 적고, 직접 관찰과 미실행을 섞지 않은 결함 보고서를 쓰는 페이지.',
  },
  en: {
    title:
      'Recording speech wording differences apart from meaning, state, and task failures — A11y Lab',
    description:
      'Writing the evidence from two conditions on three axes, the basis, the task outcome, and the difference, and a defect report that does not mix direct observation with not-run.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <EvidenceComparisonPage locale={await getServerLocale()} />;

export default Page;
