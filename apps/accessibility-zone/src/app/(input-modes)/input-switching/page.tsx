import { getServerLocale } from '@it-tech-blog/preferences/server';

import { InputSwitchingPage } from '@/components/input-modes/input-switching/InputSwitchingPage';

const metadata = {
  ko: {
    title: '음성 입력 · 외부 키보드 · 스위치와 입력 방식 전환 지원하기 — A11y Lab',
    description:
      '보이는 글자와 접근 가능한 이름을 맞춰 음성으로 부를 수 있게 하고, 터치 · 마우스 · 키보드를 어느 순간에도 배제하지 않으며, 끌기를 취소하고 탭으로 옮기고 외부 키보드로 되돌리는 최종 과업으로 15장을 마치는 페이지.',
  },
  en: {
    title:
      'Supporting speech input, external keyboards, switches, and switching input methods — A11y Lab',
    description:
      'Matching visible text and accessible names so controls can be called by voice, never excluding touch, mouse, or keyboard at any moment, and closing chapter 15 with a final task of canceling a drag, moving by tap, and moving back with an external keyboard.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <InputSwitchingPage locale={await getServerLocale()} />;

export default Page;
