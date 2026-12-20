import { getServerLocale } from '@it-tech-blog/preferences/server';

import { RegistrationEvidencePage } from '@/components/capstone/registration-evidence/RegistrationEvidencePage';

const metadata = {
  ko: {
    title: '자동 · 키보드 · 보조기술 검증으로 개선 결과와 한계 증명하기 — A11y Lab',
    description:
      '가상의 문화센터 신청 과정에서 고친 결과를 규칙 검사, 행동 검사, 키보드, 실제 보조기술 기록으로 나눠 남기고, 확인하지 못한 것을 통과로 쓰지 않는 페이지.',
  },
  en: {
    title:
      'Proving the improvement and its limits with automated, keyboard, and assistive technology checks — A11y Lab',
    description:
      'Recording the fixed result of a fictional culture center registration process as rule checks, behavior checks, keyboard, and real assistive technology records, without writing what was not checked as a pass.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <RegistrationEvidencePage locale={await getServerLocale()} />;

export default Page;
