import { getServerLocale } from '@it-tech-blog/preferences/server';

import { RegistrationChangePage } from '@/components/capstone/registration-change/RegistrationChangePage';

const metadata = {
  ko: {
    title: '컴포넌트 계약 · 회귀 테스트 · 미지의 변경 요구까지 완성하기 — A11y Lab',
    description:
      '가상의 문화센터 신청 부품의 계약을 적고, 회귀 검사가 실제로 결함을 잡는지 입증하고, 처음 보는 변경 요청을 근거로 해결해 인계하는 페이지.',
  },
  en: {
    title:
      'Completing the component contract, regression tests, and an unknown change request — A11y Lab',
    description:
      'Writing the contract of a fictional culture center registration component, proving that the regression checks really catch the defects, and resolving a change request you have not seen before with evidence, then handing it over.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <RegistrationChangePage locale={await getServerLocale()} />;

export default Page;
