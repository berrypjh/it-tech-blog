import { getServerLocale } from '@it-tech-blog/preferences/server';

import { ProcurementAndClaimsPage } from '@/components/operations/procurement-and-claims/ProcurementAndClaimsPage';

const metadata = {
  ko: {
    title: '조달 · 외부 서비스 · 문서 · 접근성 명세와 주장 검토하기 — A11y Lab',
    description:
      '외부 서비스를 구매 전 요구부터 종료 기준까지 검토하고, 공급자 자료의 범위를 실제 연동과 대조하며, 접근성 안내문과 적합성 주장을 구분하는 페이지.',
  },
  en: {
    title:
      'Reviewing procurement, external services, documents, and accessibility statements and claims — A11y Lab',
    description:
      'Reviewing an external service from pre-purchase requirements to exit criteria, checking the scope of supplier material against the real integration, and telling accessibility statements from conformance claims.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <ProcurementAndClaimsPage locale={await getServerLocale()} />;

export default Page;
