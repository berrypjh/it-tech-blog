import { getServerLocale } from '@it-tech-blog/preferences/server';

import { AxePlaywrightChecksPage } from '@/components/verification-methods/axe-playwright-checks/AxePlaywrightChecksPage';

const metadata = {
  ko: {
    title: 'axe와 Playwright로 페이지와 동적 상태 검사하기 — A11y Lab',
    description:
      '이 저장소의 axe-playwright로 규칙 검사를 주입하고, 결과의 네 배열을 읽고, 토글의 상태마다 다시 검사하는 방법을 다루는 페이지.',
  },
  en: {
    title: 'Checking pages and dynamic states with axe and Playwright — A11y Lab',
    description:
      'Injecting rule checks with the axe-playwright package in this repository, reading the four result arrays, and checking again for each state of a toggle.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <AxePlaywrightChecksPage locale={await getServerLocale()} />;

export default Page;
