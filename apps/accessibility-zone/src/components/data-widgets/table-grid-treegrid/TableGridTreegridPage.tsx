import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { apg, aria12, whatwg } from '@/components/shared/aria';
import { NextPage } from '@/components/shared/PageLink';

import { GridSection } from './sections/GridSection';
import { HierarchySection } from './sections/HierarchySection';
import { PageHeader } from './sections/PageHeader';
import { TableSection } from './sections/TableSection';
import { TasksSection } from './sections/TasksSection';
import { getToc } from './toc';

const points = {
  ko: [
    '읽고 견주는 자료는 제목과 헤더 관계를 갖춘 네이티브 table로 둡니다. 정렬 버튼은 헤더 칸 안의 네이티브 버튼과 aria-sort로 충분하고, 그것 때문에 grid로 바꾸지 않습니다.',
    'grid는 셀을 오가며 편집하고 선택하는 작업에 씁니다. Tab 정지 하나, 셀 이동 키, 편집 키, 선택과 정렬 상태, 고정 ID 추적을 모두 작성자가 맡습니다.',
    '계층은 먼저 펼침으로 충분한지 보고, 많은 가지를 화살표로 오갈 때 tree를, 가지마다 열을 읽어야 할 때만 treegrid를 씁니다.',
    'tree의 항목을 CSS로 나란히 놓은 것은 treegrid가 아닙니다. 열이 뜻을 가지면 행 · 셀 · 열 헤더가 있어야 합니다.',
  ],
  en: [
    'Keep data that is read and compared as a native table with a caption and header relationships. A sort button needs only a native button inside the header cell and aria-sort; do not switch to a grid for it.',
    'A grid is for moving among cells to edit and select. The author takes on one Tab stop, cell movement keys, editing keys, selected and sorted state, and tracking by fixed ID.',
    'For a hierarchy, first see whether disclosures are enough; use a tree to travel many branches with arrow keys, and a treegrid only when columns must be read for each branch.',
    'Tree items laid side by side with CSS are not a treegrid. If columns carry meaning there must be rows, cells, and column headers.',
  ],
};

const apgNote = (ko: string, en: string) => ({
  ko: `권장 패턴. ${ko} 규범이 아니며 예제가 호환성을 보증하지 않음 (2026-12-19 확인)`,
  en: `A recommended pattern: ${en}; not normative, and examples do not guarantee compatibility (checked 2026-12-19)`,
});

const references: DocReference[] = [
  {
    href: whatwg('tables', 'the-table-element'),
    source: same('WHATWG'),
    title: same('HTML Living Standard — The table element'),
    note: { ko: '규범 근거', en: 'The normative basis' },
  },
  {
    href: aria12('grid'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — grid role'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: aria12('treegrid'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — treegrid role'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: apg('grid'),
    source: same('W3C WAI'),
    title: same('APG — Grid Pattern'),
    note: apgNote(
      '격자 안의 초점 받을 요소 가운데 하나만 Tab 순서에 든다는 설명.',
      'only one focusable element in a grid is in the page Tab sequence',
    ),
  },
  {
    href: apg('treeview'),
    source: same('W3C WAI'),
    title: same('APG — Tree View Pattern'),
    note: apgNote('tree의 키와 상태.', 'keys and states of a tree'),
  },
  {
    href: apg('treegrid'),
    source: same('W3C WAI'),
    title: same('APG — Treegrid Pattern'),
    note: apgNote('treegrid의 키와 상태.', 'keys and states of a treegrid'),
  },
];

export const TableGridTreegridPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <TasksSection locale={locale} />
      <TableSection locale={locale} />
      <GridSection locale={locale} />
      <HierarchySection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="grid-interaction" />
    </DocLayout>
  );
};
