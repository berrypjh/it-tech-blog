import { getServerLocale } from '@it-tech-blog/preferences/server';

import { VoiceOverMacosPage } from '@/components/at-verification/voiceover-macos/VoiceOverMacosPage';

const metadata = {
  ko: {
    title: 'VoiceOver와 macOS Safari에서 커서 · Rotor · 상호작용 검증하기 — A11y Lab',
    description:
      'VoiceOver 커서와 키보드 초점과 그룹을 구분하고, Rotor로 제목과 폼 컨트롤을 찾아 03.5 · 11.3 · 14.3의 과업과 프레임 전이 과업을 macOS Safari에서 검증하는 페이지.',
  },
  en: {
    title: 'Verifying cursor, rotor, and interaction with VoiceOver and macOS Safari — A11y Lab',
    description:
      'Telling the VoiceOver cursor, keyboard focus, and groups apart, finding headings and form controls with the rotor, and verifying the tasks from 03.5, 11.3, and 14.3 plus a frame transition task in macOS Safari.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <VoiceOverMacosPage locale={await getServerLocale()} />;

export default Page;
