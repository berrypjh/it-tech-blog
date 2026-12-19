import { getServerLocale } from '@it-tech-blog/preferences/server';

import { NvdaWindowsPage } from '@/components/at-verification/nvda-windows/NvdaWindowsPage';

const metadata = {
  ko: {
    title: 'NVDA와 Windows 브라우저에서 문서 · 폼 · 복합 UI 검증하기 — A11y Lab',
    description:
      'NVDA의 시작 · 중단 · 종료, 탐색 모드와 포커스 모드, 키가 전달되는 곳을 구분하고 03.5 · 11.3 · 14.3의 과업을 한 브라우저에서 한 뒤 다른 브라우저와 비교하는 페이지.',
  },
  en: {
    title: 'Verifying documents, forms, and composite UI with NVDA and Windows browsers — A11y Lab',
    description:
      'Starting, stopping, and quitting NVDA, telling browse mode from focus mode and where keys go, then doing the tasks from 03.5, 11.3, and 14.3 in one browser and comparing with another.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <NvdaWindowsPage locale={await getServerLocale()} />;

export default Page;
