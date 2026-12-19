import { getServerLocale } from '@it-tech-blog/preferences/server';

import { ChoosingOverlaysPage } from '@/components/overlays/choosing-overlays/ChoosingOverlaysPage';

const metadata = {
  ko: {
    title: 'Modal · Non-modal Dialog · Popover · Tooltip 선택하기 — A11y Lab',
    description:
      '떠 있는 UI를 만들기 전에 본문으로 충분한지 먼저 판단하고, 의미 · 표시 방식 · 모달 여부를 서로 다른 질문으로 나눠 같은 행사 화면의 네 요구에 맞는 것을 고르는 페이지.',
  },
  en: {
    title: 'Choosing among modal and non-modal dialogs, popovers, and tooltips — A11y Lab',
    description:
      'Deciding first whether page content is enough before building floating UI, then separating semantics, presentation, and modality to choose what fits four needs on one event screen.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <ChoosingOverlaysPage locale={await getServerLocale()} />;

export default Page;
