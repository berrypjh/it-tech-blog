import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { apg, aria12 } from '@/components/shared/aria';
import { NextPage } from '@/components/shared/PageLink';

import { FocusSection } from './sections/FocusSection';
import { KeysSection } from './sections/KeysSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { StateSection } from './sections/StateSection';
import { getToc } from './toc';

const points = {
  ko: [
    '격자 안에서 초점을 받는 요소 가운데 활성 셀 하나만 tabindex="0"입니다. 글자만 있는 칸은 칸 자체가, 버튼이나 체크박스 하나가 든 칸은 그 컨트롤이 초점을 받습니다.',
    '이동하는 동안에는 격자가 화살표 · Home · End를 맡고 가장자리에서 멈춥니다. 편집하는 동안에는 입력 칸이 키를 맡습니다. 이 예제는 Enter나 F2로 편집하고 Enter로 확정, Escape로 되돌립니다.',
    '올바르지 않은 값은 확정하지 않고 이유를 입력 칸에 이어 알립니다. 사용자는 고치거나 취소할 수 있습니다.',
    'aria-sort는 지금 정렬된 열의 헤더에만, aria-selected="true"는 사용자가 고른 행에만 둡니다. 활성 셀을 선택으로 알리지 않습니다.',
    '활성 셀과 선택은 배열 위치가 아니라 고정 ID로 기억합니다. 행이 지워지면 다음 → 이전 행으로, 비면 격자 밖의 정해 둔 요소로 초점을 옮깁니다.',
  ],
  en: [
    'Of the focusable elements in a grid, only the one active cell has tabindex="0". A text-only cell receives focus itself; a cell holding one button or checkbox gives focus to that control.',
    'While moving, the grid owns the arrow keys, Home, and End, and stops at the edges. While editing, the input owns the keys. This example edits with Enter or F2, commits with Enter, and reverts with Escape.',
    'An invalid value is not committed; the reason is tied to the input, and the user can fix it or cancel.',
    'aria-sort goes only on the header of the column sorted now, and aria-selected="true" only on rows the user chose. The active cell is not conveyed as selected.',
    'The active cell and selection are remembered by fixed ID, not array position. When a row is deleted focus moves to the next, then the previous row, and when empty to a set element outside the grid.',
  ],
};

const references: DocReference[] = [
  {
    href: aria12('grid'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — grid role'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: aria12('aria-sort'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — aria-sort'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: apg('grid'),
    source: same('W3C WAI'),
    title: same('APG — Grid Pattern'),
    note: {
      ko: '권장 패턴. 가장자리에서 멈추는 이동 키, 셀 안 편집의 Enter · F2 · Escape, 칸과 컨트롤 가운데 초점을 받을 곳. 규범이 아니며 예제가 호환성을 보증하지 않음 (2026-12-19 확인)',
      en: 'A recommended pattern: movement keys that stop at the edges, Enter, F2, and Escape for editing inside a cell, and whether the cell or its control receives focus; not normative, and examples do not guarantee compatibility (checked 2026-12-19)',
    },
  },
  {
    href: 'https://www.w3.org/WAI/ARIA/apg/practices/grid-and-table-properties/',
    source: same('W3C WAI'),
    title: same('APG — Grid and Table Properties'),
    note: {
      ko: '권장 지침. aria-sort를 여러 열에 두는 것의 한계. 규범이 아님 (2026-12-19 확인)',
      en: 'Recommended guidance on the limited value of aria-sort on more than one column; not normative (checked 2026-12-19)',
    },
  },
];

export const GridInteractionPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <FocusSection locale={locale} />
      <KeysSection locale={locale} />
      <PracticeSection locale={locale} />
      <StateSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="tree-and-treegrid" />
    </DocLayout>
  );
};
