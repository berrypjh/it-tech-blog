import { getServerLocale } from '@it-tech-blog/preferences/server';

import { ShadowDomBoundariesPage } from '@/components/platform-boundaries/shadow-dom-boundaries/ShadowDomBoundariesPage';

const metadata = {
  ko: {
    title: 'Web Components · Shadow DOM의 이름 · 관계 · 포커스 경계 — A11y Lab',
    description:
      '같은 문서의 일반 체크박스와 실제 open shadow root 안의 체크박스를 견주어, 이름과 설명이 트리 안에서 완결되는지, 바깥과 안의 activeElement가 어떻게 다른지, 전역 스타일이 어디까지 닿는지 관찰하는 페이지.',
  },
  en: {
    title: 'Names, relationships, and focus boundaries in Web Components and Shadow DOM — A11y Lab',
    description:
      'Comparing a regular checkbox with one inside a real open shadow root to observe whether name and description are complete inside each tree, how the outer and inner activeElement differ, and how far global styles reach.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <ShadowDomBoundariesPage locale={await getServerLocale()} />;

export default Page;
