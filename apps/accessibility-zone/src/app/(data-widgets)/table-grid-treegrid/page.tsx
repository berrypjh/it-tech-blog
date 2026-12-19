import { getServerLocale } from '@it-tech-blog/preferences/server';

import { TableGridTreegridPage } from '@/components/data-widgets/table-grid-treegrid/TableGridTreegridPage';

const metadata = {
  ko: {
    title: 'Table · Grid · Treegrid를 사용자 작업에 맞게 선택하기 — A11y Lab',
    description:
      '같은 행사 회차 자료를 읽기, 셀 편집과 행 선택, 계층을 펼쳐 여러 열 읽기로 나누어 네이티브 table · grid · tree · treegrid 가운데 무엇을 쓸지 사용자 작업으로 정하는 페이지.',
  },
  en: {
    title: 'Choosing table, grid, or treegrid to fit the user’s task — A11y Lab',
    description:
      'Splitting the same event session data into reading, editing cells and selecting rows, and reading several columns under an expandable hierarchy, to decide among native table, grid, tree, and treegrid by the user’s task.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <TableGridTreegridPage locale={await getServerLocale()} />;

export default Page;
