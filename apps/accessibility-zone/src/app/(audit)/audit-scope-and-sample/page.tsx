import { getServerLocale } from '@it-tech-blog/preferences/server';

import { AuditScopeAndSamplePage } from '@/components/audit/audit-scope-and-sample/AuditScopeAndSamplePage';

const metadata = {
  ko: {
    title: 'WCAG-EM으로 범위 · 대표 표본 · 완전한 과정 정하기 — A11y Lab',
    description:
      'WCAG-EM 2.0의 다섯 단계로 감사 범위를 정하고, 가상 서비스 30개 뷰에서 구조화 표본 · 무작위 표본 · 완전한 과정을 골라 보는 페이지.',
  },
  en: {
    title: 'Setting scope, representative sample, and complete processes with WCAG-EM — A11y Lab',
    description:
      'Setting an audit scope with the five steps of WCAG-EM 2.0 and selecting a structured sample, a random sample, and complete processes from 30 views of a fictional service.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <AuditScopeAndSamplePage locale={await getServerLocale()} />;

export default Page;
