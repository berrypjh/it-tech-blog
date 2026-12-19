import { getServerLocale } from '@it-tech-blog/preferences/server';

import { SupportMatrixPage } from '@/components/at-verification/support-matrix/SupportMatrixPage';

const metadata = {
  ko: {
    title: '지원 조합 · 버전 · 설정 · 과업 · 판정 기준 정하기 — A11y Lab',
    description:
      '필수 지원 · 탐색적 확인 · 미확인을 근거로 나누고, 환경표와 판정 기준, 시작 · 중단 · 원복 순서, 복사해 쓰는 기록 칸으로 실제 보조기술 검증을 계획하는 페이지.',
  },
  en: {
    title:
      'Deciding supported combinations, versions, settings, tasks, and pass criteria — A11y Lab',
    description:
      'Planning verification with real assistive technology: sorting combinations into required, exploratory, and not checked, with an environment table, pass criteria, a start-stop-restore order, and a record template to copy.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <SupportMatrixPage locale={await getServerLocale()} />;

export default Page;
