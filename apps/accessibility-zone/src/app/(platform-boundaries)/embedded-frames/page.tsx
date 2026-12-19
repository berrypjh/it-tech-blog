import { getServerLocale } from '@it-tech-blog/preferences/server';

import { EmbeddedFramesPage } from '@/components/platform-boundaries/embedded-frames/EmbeddedFramesPage';

const metadata = {
  ko: {
    title: 'iframe · 임베드 · 서드파티 위젯의 탐색과 책임 범위 — A11y Lab',
    description:
      '실제 iframe 하나를 키보드로 드나들며 프레임 제목 · 문서 제목 · 내부 이름의 책임을 나누고, 프레임을 쓸 수 없을 때의 대체 경로와 통합자 · 공급자의 조치 범위를 정리하는 페이지.',
  },
  en: {
    title: 'Navigation and responsibility for iframes, embeds, and third-party widgets — A11y Lab',
    description:
      'Moving in and out of one real iframe by keyboard to split responsibility for the frame title, document title, and inner names, with a fallback path when the frame is unavailable and what the integrator and the supplier each act on.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <EmbeddedFramesPage locale={await getServerLocale()} />;

export default Page;
