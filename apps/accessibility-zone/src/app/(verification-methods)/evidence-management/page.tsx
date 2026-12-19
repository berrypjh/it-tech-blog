import { getServerLocale } from '@it-tech-blog/preferences/server';

import { EvidenceManagementPage } from '@/components/verification-methods/evidence-management/EvidenceManagementPage';

const metadata = {
  ko: {
    title: 'ACT 판정 · 미확인 결과 · 오탐 · 예외와 회귀 근거 관리하기 — A11y Lab',
    description:
      'ACT 규칙의 다섯 결과를 구분하고, 오탐 주장과 예외 · 유예를 나눠 적고, 수정 전후의 근거를 같은 조건으로 묶는 페이지.',
  },
  en: {
    title:
      'Managing ACT outcomes, unconfirmed results, false positives, exceptions, and regression evidence — A11y Lab',
    description:
      'Telling apart the five outcomes of an ACT rule, writing false-positive claims apart from exceptions and waivers, and bundling evidence before and after a fix under the same conditions.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <EvidenceManagementPage locale={await getServerLocale()} />;

export default Page;
