import { getServerLocale } from '@it-tech-blog/preferences/server';

import { OwnershipAndRegressionPage } from '@/components/design-system/ownership-and-regression/OwnershipAndRegressionPage';

const metadata = {
  ko: {
    title: '디자인 · 콘텐츠 · 개발의 책임과 변경 · 배포 · 소비 서비스 회귀 연결하기 — A11y Lab',
    description:
      '음소거 토글의 계약을 두 소비 화면에 적용하고, 변경 제안을 책임 · 영향 · 검사 시점으로 판정하는 계약서를 쓰는 페이지.',
  },
  en: {
    title:
      'Connecting design, content, and development responsibilities to change, release, and consumer regression — A11y Lab',
    description:
      'Applying the mute toggle contract to two consumer screens and writing a contract that judges a proposed change by responsibility, impact, and when to check.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <OwnershipAndRegressionPage locale={await getServerLocale()} />;

export default Page;
