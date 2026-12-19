import { getServerLocale } from '@it-tech-blog/preferences/server';

import { AccessibleTokensPage } from '@/components/design-system/accessible-tokens/AccessibleTokensPage';

const metadata = {
  ko: {
    title: '색 · 타이포그래피 · 포커스 · 모션 · 목표 크기 토큰 설계하기 — A11y Lab',
    description:
      '색, 글자, 포커스, 모션, 목표 크기 토큰을 목적에서 실제 규칙, 소비 컴포넌트, 검사 방법까지 한 행으로 추적하는 페이지.',
  },
  en: {
    title: 'Designing tokens for color, typography, focus, motion, and target size — A11y Lab',
    description:
      'Tracing color, type, focus, motion, and target-size tokens in one row from purpose to the real rule, the consuming component, and the check.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <AccessibleTokensPage locale={await getServerLocale()} />;

export default Page;
