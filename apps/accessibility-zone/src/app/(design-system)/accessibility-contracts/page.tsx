import { getServerLocale } from '@it-tech-blog/preferences/server';

import { AccessibilityContractsPage } from '@/components/design-system/accessibility-contracts/AccessibilityContractsPage';

const metadata = {
  ko: {
    title: '의미 · 이름 · 상태 · 키보드 · 포커스 · 알림 계약 정의하기 — A11y Lab',
    description:
      '음소거 토글 하나의 의미, 이름, 상태, 키보드, 포커스, 알림을 누가 언제 무엇을 하면 무엇이 바뀌는지의 계약 표로 적는 페이지.',
  },
  en: {
    title:
      'Defining contracts for meaning, name, state, keyboard, focus, and notifications — A11y Lab',
    description:
      'Writing the meaning, name, state, keyboard, focus, and notifications of one mute toggle as a contract table of who does what when and what changes.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <AccessibilityContractsPage locale={await getServerLocale()} />;

export default Page;
