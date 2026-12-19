import { getServerLocale } from '@it-tech-blog/preferences/server';

import { TooltipAndPopoverPage } from '@/components/overlays/tooltip-and-popover/TooltipAndPopoverPage';

const metadata = {
  ko: {
    title: 'Tooltip · Popover의 트리거 · 유지 · 종료와 터치 대안 구현하기 — A11y Lab',
    description:
      '조작 요소가 없는 짧은 설명은 tooltip으로, 링크나 버튼이 필요한 도움말은 버튼으로 여는 popover로 만들고, 열림 · 유지 · 닫힘 · 다시 열림과 터치에서의 대안을 확인하는 페이지.',
  },
  en: {
    title:
      'Implementing triggers, persistence, dismissal, and touch alternatives for tooltips and popovers — A11y Lab',
    description:
      'Building a short description with nothing to operate as a tooltip and help that needs links or buttons as a popover opened by a button, then checking opening, staying, closing, reopening, and the alternative on touch.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <TooltipAndPopoverPage locale={await getServerLocale()} />;

export default Page;
