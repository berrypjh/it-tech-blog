import { getServerLocale } from '@it-tech-blog/preferences/server';

import { TreeAndTreegridPage } from '@/components/data-widgets/tree-and-treegrid/TreeAndTreegridPage';

const metadata = {
  ko: {
    title: 'Tree · Treegrid의 계층 · 확장 · 선택 · 탐색 구현하기 — A11y Lab',
    description:
      '지역 · 행사장 · 회차의 계층을 실제 tree와 작은 treegrid로 만들어, 펼침과 이동과 선택을 나누고, 늦게 오는 자식과 접힌 자손과 지워진 선택을 처리하는 페이지.',
  },
  en: {
    title:
      'Implementing hierarchy, expansion, selection, and navigation in a tree and treegrid — A11y Lab',
    description:
      'Building the hierarchy of regions, venues, and sessions as a real tree and a small treegrid, separating expansion, movement, and selection, and handling late children, collapsed descendants, and a removed selection.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <TreeAndTreegridPage locale={await getServerLocale()} />;

export default Page;
