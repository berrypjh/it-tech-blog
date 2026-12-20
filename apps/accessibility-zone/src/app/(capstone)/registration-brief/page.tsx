import { getServerLocale } from '@it-tech-blog/preferences/server';

import { RegistrationBriefPage } from '@/components/capstone/registration-brief/RegistrationBriefPage';

const metadata = {
  ko: {
    title: '예약 · 신청 서비스의 접근성 범위와 결함 재현 계획 세우기 — A11y Lab',
    description:
      '가상의 문화센터 신청 과정에 들어온 제보 두 건과 상황 기록을 읽고, 원인을 정하기 전에 범위와 성공 조건, 반증할 관찰을 적은 재현 계획을 세우는 페이지.',
  },
  en: {
    title:
      'Setting the accessibility scope and a defect reproduction plan for a booking and registration service — A11y Lab',
    description:
      'Reading two reports and the situation records of a fictional culture center registration process, and writing a reproduction plan with scope, success conditions, and refuting observations before deciding on a cause.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <RegistrationBriefPage locale={await getServerLocale()} />;

export default Page;
