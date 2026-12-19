import { getServerLocale } from '@it-tech-blog/preferences/server';

import { RouterDefaultsPage } from '@/components/react-rendering/router-defaults/RouterDefaultsPage';

const metadata = {
  ko: {
    title: 'Next.js 라우터의 기본 동작과 애플리케이션의 책임 검증하기 — A11y Lab',
    description:
      '직접 방문과 Link 전환에서 주소 · 제목 · 초점 · 스크롤을 기록해 견주고, Next.js 문서의 설명 · 설치된 버전의 구현 · 직접 관찰 · 제품이 보완할 일을 나누는 페이지.',
  },
  en: {
    title:
      'Verifying the Next.js router’s defaults and the application’s responsibilities — A11y Lab',
    description:
      'Recording and comparing address, title, focus, and scroll on a direct visit and a Link transition, and separating what the Next.js docs say, what the installed version implements, what you observe, and what the product must add.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <RouterDefaultsPage locale={await getServerLocale()} />;

export default Page;
