import { getServerLocale } from '@it-tech-blog/preferences/server';

import { ExternalComponentsPage } from '@/components/design-system/external-components/ExternalComponentsPage';

const metadata = {
  ko: {
    title: 'Headless 라이브러리 · 외부 컴포넌트의 지원 범위 평가하기 — A11y Lab',
    description:
      '설정 팝오버가 쓰는 외부 컴포넌트를 소스 근거, 문서 약속, 설치 버전, 실측, 미확인으로 나눠 조합마다 평가하는 페이지.',
  },
  en: {
    title: 'Evaluating the support scope of headless libraries and external components — A11y Lab',
    description:
      'Evaluating the external components used by the settings popover per combination, separating source evidence, documented promises, installed version, measurement, and unknowns.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <ExternalComponentsPage locale={await getServerLocale()} />;

export default Page;
