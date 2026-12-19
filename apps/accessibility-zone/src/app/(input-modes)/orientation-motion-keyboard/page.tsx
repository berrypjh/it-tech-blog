import { getServerLocale } from '@it-tech-blog/preferences/server';

import { OrientationMotionKeyboardPage } from '@/components/input-modes/orientation-motion-keyboard/OrientationMotionKeyboardPage';

const metadata = {
  ko: {
    title: '화면 방향 · 동작 감지 · 확대 · 가상 키보드에 대응하기 — A11y Lab',
    description:
      '화면 방향을 한쪽으로 묶지 않고, 흔들기 같은 동작 입력에 일반 컨트롤 대안과 끄기를 두며, 확대를 막지 않고, 좁은 폼에서 입력 · 오류 수정 · 완료가 회전과 확대 뒤에도 이어지는지 확인하는 페이지.',
  },
  en: {
    title: 'Responding to orientation, motion actuation, zoom, and virtual keyboards — A11y Lab',
    description:
      'Not locking the display orientation, giving motion input such as shaking an ordinary control alternative and a way to turn it off, not blocking zoom, and checking that entry, error correction, and completion in a narrow form carry on after rotating and zooming.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <OrientationMotionKeyboardPage locale={await getServerLocale()} />;

export default Page;
