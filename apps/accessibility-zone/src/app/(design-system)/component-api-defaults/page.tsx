import { getServerLocale } from '@it-tech-blog/preferences/server';

import { ComponentApiDefaultsPage } from '@/components/design-system/component-api-defaults/ComponentApiDefaultsPage';

const metadata = {
  ko: {
    title: '접근 가능한 기본값과 잘못된 조합을 줄이는 컴포넌트 API — A11y Lab',
    description:
      '음소거 토글을 단일 설정과 회차 목록에 두고, 이름 · 눌림 상태 · 대기 · 오류 · 재시도를 API와 상태 계약으로 정해 직접 재현하는 페이지.',
  },
  en: {
    title: 'Component APIs with accessible defaults that reduce wrong combinations — A11y Lab',
    description:
      'Placing a mute toggle in a single setting and a session list, defining name, pressed state, waiting, error, and retry as an API and a state contract, and reproducing them yourself.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <ComponentApiDefaultsPage locale={await getServerLocale()} />;

export default Page;
