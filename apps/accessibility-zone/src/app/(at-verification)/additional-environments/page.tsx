import { getServerLocale } from '@it-tech-blog/preferences/server';

import { AdditionalEnvironmentsPage } from '@/components/at-verification/additional-environments/AdditionalEnvironmentsPage';

const metadata = {
  ko: {
    title: 'JAWS · 확대 · 음성 제어 · 스위치 · 점자 환경의 추가 검증 계획하기 — A11y Lab',
    description:
      '추가 조합을 고르는 이유를 과업 · 입력 수단 · 지원 근거 · 위험에 잇고, 다섯 환경의 진입 · 종료와 한 가지 시도, 실행하지 못할 때 남길 기록을 계획하는 페이지.',
  },
  en: {
    title:
      'Planning additional verification for JAWS, magnification, voice control, switch, and braille environments — A11y Lab',
    description:
      'Tying the reason for each added combination to tasks, input means, support basis, and risk, and planning entry, exit, one attempt, and the record to leave when a combination cannot be run.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <AdditionalEnvironmentsPage locale={await getServerLocale()} />;

export default Page;
