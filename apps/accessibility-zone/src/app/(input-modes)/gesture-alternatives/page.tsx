import { getServerLocale } from '@it-tech-blog/preferences/server';

import { GestureAlternativesPage } from '@/components/input-modes/gesture-alternatives/GestureAlternativesPage';

const metadata = {
  ko: {
    title: '드래그 · 경로 · 다중 포인터 제스처에 동등한 조작 제공하기 — A11y Lab',
    description:
      '경로 · 다중 포인터 제스처와 드래그를 서로 다른 기준으로 판정하고, 행사 순서에서 B를 C 아래로 옮기는 일을 끌기와 버튼 두 길로 같은 결과에 닿게 만들며, 끌기를 취소했을 때 원래 순서로 돌아오는지 확인하는 페이지.',
  },
  en: {
    title: 'Providing equivalent operation for drag, path, and multipoint gestures — A11y Lab',
    description:
      'Judging path and multipoint gestures and dragging under different criteria, making the move of B below C in an event order reach the same result by dragging and by a button, and checking that a canceled drag returns to the original order.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <GestureAlternativesPage locale={await getServerLocale()} />;

export default Page;
