import { getServerLocale } from '@it-tech-blog/preferences/server';

import { MobileScreenReadersPage } from '@/components/at-verification/mobile-screen-readers/MobileScreenReadersPage';

const metadata = {
  ko: {
    title: 'iOS VoiceOver와 Android TalkBack으로 모바일 웹 검증하기 — A11y Lab',
    description:
      'iOS Safari와 VoiceOver, Android Chrome과 TalkBack을 구분해 시작 · 정지와 대표 제스처를 확인하고, 순서 바꾸기 · 오류 수정 · 프레임 이탈 과업을 직접 터치와 따로 기록하는 페이지.',
  },
  en: {
    title: 'Verifying the mobile web with iOS VoiceOver and Android TalkBack — A11y Lab',
    description:
      'Separating iOS Safari with VoiceOver from Android Chrome with TalkBack, checking start, stop, and representative gestures, and recording the reorder, error-fixing, and frame-leaving tasks apart from direct touch.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <MobileScreenReadersPage locale={await getServerLocale()} />;

export default Page;
