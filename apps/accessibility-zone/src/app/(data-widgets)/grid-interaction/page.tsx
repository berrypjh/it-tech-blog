import { getServerLocale } from '@it-tech-blog/preferences/server';

import { GridInteractionPage } from '@/components/data-widgets/grid-interaction/GridInteractionPage';

const metadata = {
  ko: {
    title: 'Grid의 셀 이동 · 편집 · 정렬 · 선택 구현하기 — A11y Lab',
    description:
      'Tab이 한 번만 멈추는 편집 격자에서 화살표로 셀을 옮기고, Enter와 F2로 편집하고 Escape로 되돌리며, 정렬과 삭제 뒤에도 고정 ID로 같은 행을 따라가게 만드는 페이지.',
  },
  en: {
    title: 'Implementing cell movement, editing, sorting, and selection in a grid — A11y Lab',
    description:
      'Building an editable grid with one Tab stop: moving among cells with arrow keys, editing with Enter and F2 and reverting with Escape, and following the same row by fixed ID after sorting and deleting.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <GridInteractionPage locale={await getServerLocale()} />;

export default Page;
