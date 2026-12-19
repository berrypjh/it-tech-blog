import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { apg, aria12 } from '@/components/shared/aria';
import { NextPage } from '@/components/shared/PageLink';

import { FeedSection } from './sections/FeedSection';
import { KindsSection } from './sections/KindsSection';
import { PageHeader } from './sections/PageHeader';
import { TaskSection } from './sections/TaskSection';
import { VirtualSection } from './sections/VirtualSection';
import { getToc } from './toc';

const points = {
  ko: [
    '가상화는 무엇을 그릴지, 무한 로딩은 언제 더 받을지, feed는 글을 이어 읽는 구조의 역할을 정합니다. 서로 다른 문제이고, feed를 평범한 목록에 붙이지 않습니다.',
    '일부만 그리면 전체 행 수(aria-rowcount)와 행의 위치(aria-rowindex)를 작성자가 알립니다. 둘 다 1부터 세고 헤더 행을 포함하며, 전체를 모르면 -1입니다.',
    '초점을 가진 행을 빼기 전에 옮겨 갈 대상을 먼저 그리고 초점을 옮깁니다. 활성 항목은 DOM 요소가 아니라 논리적 ID로 기억합니다.',
    '저절로 더 받아 오지 않고 “더 보기” 버튼과 건너뛰기 길을 둡니다. 끝 · 실패 · 취소 어느 경우에도 aria-busy를 풀고, 새 항목으로 초점을 끌어가지 않습니다.',
    'feed의 글에는 이름과 aria-posinset · aria-setsize를 주고, 행 번호와 섞지 않습니다.',
    'DOM의 개수와 속성이 맞아도 읽기 커서가 자리를 지키는지는 보증되지 않습니다. 실제 보조기술로 따로 확인합니다.',
  ],
  en: [
    'Virtualization decides what to render, infinite loading decides when to fetch more, and a feed is the role of a structure for reading articles in sequence. They are different problems, and a feed is not put on ordinary lists.',
    'When only part is rendered, the author tells the total rows (aria-rowcount) and each row’s position (aria-rowindex). Both count from 1 and include the header row; use -1 when the total is unknown.',
    'Before removing a focused row, render the destination first and move focus. Remember the active item by logical ID, not by DOM element.',
    'Do not fetch more automatically; provide a “load more” button and a way to skip. Release aria-busy on end, failure, and cancel alike, and do not pull focus to new items.',
    'Give feed articles a name and aria-posinset and aria-setsize, and do not mix them with row numbers.',
    'Even when DOM counts and attributes are right, whether the reading cursor keeps its place is not guaranteed. Verify with real assistive technology separately.',
  ],
};

const checked = {
  ko: '권장 패턴. 규범이 아니며 예제가 호환성을 보증하지 않음 (2026-12-19 확인)',
  en: 'A recommended pattern; not normative, and examples do not guarantee compatibility (checked 2026-12-19)',
};

const references: DocReference[] = [
  {
    href: aria12('aria-rowcount'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — aria-rowcount · aria-rowindex'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: aria12('feed'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — feed role'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: 'https://www.w3.org/WAI/ARIA/apg/practices/grid-and-table-properties/',
    source: same('W3C WAI'),
    title: same('APG — Grid and Table Properties'),
    note: checked,
  },
  { href: apg('feed'), source: same('W3C WAI'), title: same('APG — Feed Pattern'), note: checked },
  { href: apg('grid'), source: same('W3C WAI'), title: same('APG — Grid Pattern'), note: checked },
  {
    href: apg('treeview'),
    source: same('W3C WAI'),
    title: same('APG — Tree View Pattern'),
    note: checked,
  },
  {
    href: apg('treegrid'),
    source: same('W3C WAI'),
    title: same('APG — Treegrid Pattern'),
    note: checked,
  },
  {
    href: `${apg('dialog-modal')}examples/datepicker-dialog/`,
    source: same('W3C WAI'),
    title: same('APG — Date Picker Dialog Example'),
    note: {
      ko: '예제. 스스로 실제 서비스용이 아니라고 밝힘. 규범이 아님 (2026-12-19 확인)',
      en: 'An example that states it is not intended for production; not normative (checked 2026-12-19)',
    },
  },
];

export const VirtualizedListsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <KindsSection locale={locale} />
      <VirtualSection locale={locale} />
      <FeedSection locale={locale} />
      <TaskSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="mobile-test-scope" />
    </DocLayout>
  );
};
