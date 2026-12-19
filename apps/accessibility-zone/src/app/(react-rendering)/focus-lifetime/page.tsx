import { getServerLocale } from '@it-tech-blog/preferences/server';

import { FocusLifetimePage } from '@/components/react-rendering/focus-lifetime/FocusLifetimePage';

const metadata = {
  ko: {
    title: 'key · ref · Effect · 재렌더링 · 해제에 따른 포커스 수명 관리하기 — A11y Lab',
    description:
      '같은 key로 다시 그릴 때와 key를 바꿔 새로 만들 때의 값 · 선택 범위 · 초점을 견주고, 편집 중인 행을 지운 뒤의 초점 정책과 ref · Effect · 타이머의 정리를 다루는 페이지.',
  },
  en: {
    title:
      'Managing the lifetime of focus across key, ref, Effect, re-rendering, and unmounting — A11y Lab',
    description:
      'Comparing value, selection range, and focus when re-rendering with the same key versus recreating with a new key, and covering the focus policy after removing the row being edited and the cleanup of refs, Effects, and timers.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <FocusLifetimePage locale={await getServerLocale()} />;

export default Page;
