import { getServerLocale } from '@it-tech-blog/preferences/server';

import { RemediationPriorityPage } from '@/components/audit/remediation-priority/RemediationPriorityPage';

const metadata = {
  ko: {
    title: '과업 차단 · 사용자 영향 · 빈도 · 확산 범위로 개선 순서 정하기 — A11y Lab',
    description:
      '세 가지 발견을 과업 차단, 사용자 영향, 관찰 빈도, 확산 범위, 대안의 동등성으로 견줘 조치 순서와 그 근거를 적는 페이지.',
  },
  en: {
    title: 'Ordering fixes by task blocking, user impact, frequency, and spread — A11y Lab',
    description:
      'Comparing three findings by task blocking, user impact, observed frequency, spread, and equivalence of alternatives to write an order of action and its grounds.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <RemediationPriorityPage locale={await getServerLocale()} />;

export default Page;
