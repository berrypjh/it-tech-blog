import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { apg, aria12 } from '@/components/shared/aria';
import { NextPage } from '@/components/shared/PageLink';

import { PageHeader } from './sections/PageHeader';
import { TreegridPracticeSection } from './sections/TreegridPracticeSection';
import { TreegridSection } from './sections/TreegridSection';
import { TreePracticeSection } from './sections/TreePracticeSection';
import { TreeSection } from './sections/TreeSection';
import { getToc } from './toc';

const points = {
  ko: [
    'tree의 가지는 활성 · 선택 · 확장이라는 서로 다른 상태를 가집니다. 오른쪽 화살표는 접힌 가지를 펼치고 펼친 가지에서는 첫 자식으로 가며, 왼쪽 화살표는 펼친 가지를 접고 그 밖에는 부모로 갑니다.',
    'aria-expanded는 자식을 가질 수 있는 가지에만 둡니다. 가지를 접어 자손이 사라질 때 Tab이 멈출 자리는 보이는 조상으로 옮기고, 가려진 선택은 나무 밖에 보여 줍니다.',
    '늦게 온 자식은 사용자가 이미 접은 가지를 다시 펼치지 않습니다. 불러오는 중 · 없음 · 실패는 가지가 아니라 나무 밖의 글로 알리고, 실패한 가지는 다시 펼쳐 재시도할 수 있게 합니다.',
    'treegrid는 초점을 행에 둘지 칸에 둘지부터 정합니다. 이 예제는 칸에만 두어 화살표는 언제나 칸을 옮기고, 펼침은 부모 행 첫 칸의 Enter로 합니다.',
    'tree를 CSS로 나란히 놓은 것은 treegrid가 아닙니다. treegrid의 지원은 조합마다 차이가 커서 실제 보조기술로 확인합니다.',
  ],
  en: [
    'A tree node holds different states: active, selected, and expanded. Right Arrow opens a closed node and moves to the first child of an open one; Left Arrow closes an open node and otherwise moves to the parent.',
    'aria-expanded goes only on nodes that can have children. When collapsing removes descendants, move the Tab stop to a visible ancestor and show a hidden selection outside the tree.',
    'Late children do not reopen a node the user already collapsed. Loading, none, and failure are told in text outside the tree, not as nodes, and a failed node can be expanded again to retry.',
    'A treegrid starts by deciding whether focus goes on rows or cells. This example uses cells only, so arrow keys always move cells and expansion is Enter on the first cell of a parent row.',
    'A tree laid out side by side with CSS is not a treegrid. Treegrid support varies widely by combination, so check with real assistive technology.',
  ],
};

const apgNote = (ko: string, en: string) => ({
  ko: `권장 패턴. ${ko} 규범이 아니며 예제가 호환성을 보증하지 않음 (2026-12-19 확인)`,
  en: `A recommended pattern: ${en}; not normative, and examples do not guarantee compatibility (checked 2026-12-19)`,
});

const references: DocReference[] = [
  {
    href: aria12('tree'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — tree role'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: aria12('treegrid'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — treegrid role'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: aria12('aria-expanded'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — aria-expanded'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: apg('treeview'),
    source: same('W3C WAI'),
    title: same('APG — Tree View Pattern'),
    note: apgNote(
      '오른쪽 · 왼쪽 화살표의 세 경우와 끝 가지에 aria-expanded를 두지 않는다는 설명.',
      'the three cases of Right and Left Arrow, and that end nodes do not have aria-expanded',
    ),
  },
  {
    href: apg('treegrid'),
    source: same('W3C WAI'),
    title: same('APG — Treegrid Pattern'),
    note: apgNote(
      '행과 칸의 초점, 칸만 초점을 받을 때 첫 칸의 Enter로 자식 행을 여닫는다는 설명.',
      'row and cell focus, and Enter on the first cell opening or closing child rows when only cells take focus',
    ),
  },
];

export const TreeAndTreegridPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <TreeSection locale={locale} />
      <TreePracticeSection locale={locale} />
      <TreegridSection locale={locale} />
      <TreegridPracticeSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="date-picker" />
    </DocLayout>
  );
};
