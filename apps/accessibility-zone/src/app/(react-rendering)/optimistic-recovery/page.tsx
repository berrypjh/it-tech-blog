import { getServerLocale } from '@it-tech-blog/preferences/server';

import { OptimisticRecoveryPage } from '@/components/react-rendering/optimistic-recovery/OptimisticRecoveryPage';

const metadata = {
  ko: {
    title: '비동기 폼 · 낙관적 갱신 · 경쟁 상태 · 실패 복구 구현하기 — A11y Lab',
    description:
      '확정값 · 표시 중인 값 · 초안 · 오류 · 요청 세대를 나누고, 응답 순서를 직접 정해 뒤늦은 실패에도 S17 좌석 수와 입력과 초점을 지키는 최종 과업 페이지.',
  },
  en: {
    title:
      'Building async forms, optimistic updates, race handling, and failure recovery — A11y Lab',
    description:
      'A final-task page that separates confirmed value, displayed value, draft, error, and request generation, and has you decide the response order to keep the S17 seat count, input, and focus through a late failure.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <OptimisticRecoveryPage locale={await getServerLocale()} />;

export default Page;
