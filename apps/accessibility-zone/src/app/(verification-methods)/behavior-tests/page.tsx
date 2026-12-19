import { getServerLocale } from '@it-tech-blog/preferences/server';

import { BehaviorTestsPage } from '@/components/verification-methods/behavior-tests/BehaviorTestsPage';

const metadata = {
  ko: {
    title: '역할 · 이름 · 상태 · 키보드 · 포커스를 행동으로 검증하기 — A11y Lab',
    description:
      '토글 버튼을 역할과 이름으로 찾고, Enter · Space · 클릭마다 상태와 초점을 단언하는 행동 검사를 쓰는 페이지.',
  },
  en: {
    title: 'Verifying role, name, state, keyboard, and focus through behavior — A11y Lab',
    description:
      'Finding a toggle button by role and name, and writing behavior checks that assert state and focus after Enter, Space, and click.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <BehaviorTestsPage locale={await getServerLocale()} />;

export default Page;
