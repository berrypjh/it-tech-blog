import { getServerLocale } from '@it-tech-blog/preferences/server';

import { CauseLayersPage } from '@/components/audit/cause-layers/CauseLayersPage';

const metadata = {
  ko: {
    title: 'HTML · CSS · ARIA · 포커스 · 상태 · 플랫폼 중 원인 계층 찾기 — A11y Lab',
    description:
      '한 제보의 원인 후보를 여섯 계층으로 나누고, 계층마다 관찰할 값과 가설을 반증하는 다음 검사를 정하는 페이지.',
  },
  en: {
    title: 'Finding the cause layer among HTML, CSS, ARIA, focus, state, and platform — A11y Lab',
    description:
      'Splitting the cause candidates of one report into six layers and setting, for each, the value to observe and the next check that could refute the hypothesis.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <CauseLayersPage locale={await getServerLocale()} />;

export default Page;
