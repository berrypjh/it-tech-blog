import { getServerLocale } from '@it-tech-blog/preferences/server';

import { StorybookChecksPage } from '@/components/verification-methods/storybook-checks/StorybookChecksPage';

const metadata = {
  ko: {
    title: 'Storybook에서 컴포넌트 변형 · 조합 · 소비 화면 검사하기 — A11y Lab',
    description:
      '이 저장소의 실제 스토리를 읽으며 하나의 변형, 설정 조합, 실제 소비 화면의 세 단계에서 각각 무엇을 더 확인해야 하는지 견주는 페이지.',
  },
  en: {
    title:
      'Checking component variants, combinations, and consumer screens in Storybook — A11y Lab',
    description:
      'Reading real stories in this repository and comparing what more to confirm at three stages: one variant, combinations of settings, and the real consumer screen.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <StorybookChecksPage locale={await getServerLocale()} />;

export default Page;
