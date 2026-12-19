import { getServerLocale } from '@it-tech-blog/preferences/server';

import { ReportReproductionPage } from '@/components/audit/report-reproduction/ReportReproductionPage';

const metadata = {
  ko: {
    title: '사용자 제보를 최소 재현과 기대 · 실제 동작으로 바꾸기 — A11y Lab',
    description:
      '막연한 제보 한 줄에서 빠진 정보를 찾아 목표, 환경, 최소 재현 단계, 기대와 실제, 미확인 조건으로 적는 페이지.',
  },
  en: {
    title:
      'Turning a user report into a minimal reproduction with expected and actual behavior — A11y Lab',
    description:
      'Finding what is missing in a vague one-line report and writing it as goal, environment, minimal steps, expected and actual, and unconfirmed conditions.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <ReportReproductionPage locale={await getServerLocale()} />;

export default Page;
