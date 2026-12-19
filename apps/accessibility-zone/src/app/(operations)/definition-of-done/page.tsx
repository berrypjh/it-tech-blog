import { getServerLocale } from '@it-tech-blog/preferences/server';

import { DefinitionOfDonePage } from '@/components/operations/definition-of-done/DefinitionOfDonePage';

const metadata = {
  ko: {
    title: '기획 · 디자인 · 개발 · 배포의 완료 기준과 담당자 정하기 — A11y Lab',
    description:
      '제품 단위 인수표에 단계마다 결정권자 한 명, 들어오는 근거, 완료 조건, 보류 시 조치를 적고 두 출시 시나리오를 판독하는 페이지.',
  },
  en: {
    title:
      'Setting completion criteria and owners for planning, design, development, and release — A11y Lab',
    description:
      'Writing one decision owner, incoming evidence, completion conditions, and the action on hold for each stage in a product handover table, and reading two release scenarios.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <DefinitionOfDonePage locale={await getServerLocale()} />;

export default Page;
