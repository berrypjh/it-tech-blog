import { getServerLocale } from '@it-tech-blog/preferences/server';

import { RetestAndPlatformReportsPage } from '@/components/audit/retest-and-platform-reports/RetestAndPlatformReportsPage';

const metadata = {
  ko: {
    title: '수정 · 재검증 · 잔여 위험을 보고하고 플랫폼 결함 제보하기 — A11y Lab',
    description:
      '수정 전후를 같은 조건으로 견주고, 기대 · 미실행 · 실제 관찰을 나눠 잔여 위험과 함께 보고하며, 플랫폼 결함 제보 초안을 쓰는 페이지.',
  },
  en: {
    title: 'Reporting fixes, retests, and residual risk, and reporting platform defects — A11y Lab',
    description:
      'Comparing before and after a fix under the same conditions, reporting expectation, not run, and actual observation apart with residual risk, and drafting a platform defect report.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <RetestAndPlatformReportsPage locale={await getServerLocale()} />;

export default Page;
