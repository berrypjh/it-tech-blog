import { getServerLocale } from '@it-tech-blog/preferences/server';

import { MobileTestScopePage } from '@/components/input-modes/mobile-test-scope/MobileTestScopePage';

const metadata = {
  ko: {
    title: '반응형 웹 · 모바일 웹 · 네이티브 앱의 검증 범위 구분하기 — A11y Lab',
    description:
      '같은 행사 순서 바꾸기 과업을 좁힌 데스크톱 창, 모바일 브라우저, 앱 내 웹뷰, 네이티브 화면에 대입해 렌더러 · 실제 입력 · 운영체제와 보조기술이 어떻게 달라지는지 견주고, 확인한 범위와 미검증을 한 줄 기록으로 남기는 페이지.',
  },
  en: {
    title: 'Telling apart what responsive web, mobile web, and native app checks cover — A11y Lab',
    description:
      'Placing the same event reordering task in a narrowed desktop window, a mobile browser, an in-app web view, and a native screen to compare how the renderer, real input, and operating system and assistive technology differ, and recording what was checked and what was not.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <MobileTestScopePage locale={await getServerLocale()} />;

export default Page;
