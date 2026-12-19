import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';
import { Steps } from '@/components/shared/Steps';

import { VirtualGridDemo } from '../demos/VirtualGridDemo';
import { getToc } from '../toc';

const code = {
  ko: `<!-- 자료 24행 + 헤더 1행 = 25. 문서에는 13~18번째 자료 행만 있다 -->
<table role="grid" aria-label="회차 격자" aria-rowcount="25">
  <thead>
    <tr role="row" aria-rowindex="1"> … </tr>
  </thead>
  <tbody>
    <tr role="row" aria-rowindex="14"> <th role="rowheader" scope="row">S13</th> … </tr>
    <tr role="row" aria-rowindex="15"> <th role="rowheader" scope="row">S14</th> … </tr>
    …
  </tbody>
</table>`,
  en: `<!-- 24 data rows + 1 header row = 25. Only data rows 13 to 18 are in the document -->
<table role="grid" aria-label="Session grid" aria-rowcount="25">
  <thead>
    <tr role="row" aria-rowindex="1"> … </tr>
  </thead>
  <tbody>
    <tr role="row" aria-rowindex="14"> <th role="rowheader" scope="row">S13</th> … </tr>
    <tr role="row" aria-rowindex="15"> <th role="rowheader" scope="row">S14</th> … </tr>
    …
  </tbody>
</table>`,
};

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        모든 행이 문서에 있으면 브라우저가 행 수와 위치를 스스로 계산합니다. 일부만 그리면 그 계산이
        틀리므로 작성자가 알려야 합니다. 격자에는 aria-rowcount로 전체 행 수를, 행에는
        aria-rowindex로 전체에서의 위치를 줍니다. 둘 다 1부터 세고 헤더 행을 포함합니다.{' '}
        <PageLink locale={locale} id="grid-interaction" />의 격자에 이 둘만 더한 것이 아래
        예제입니다.
      </>
    ),
    codeLabel: '24행 가운데 6행만 그린 격자의 행 수와 행 번호',
    caption: '행 수와 위치를 알리는 속성',
    head: ['속성', '어디에', '값', '주의'],
    rows: [
      [
        'aria-rowcount',
        'grid · table · treegrid',
        '헤더를 포함한 전체 행 수',
        '전체를 모르면 -1. 모든 행이 문서에 있으면 쓰지 않는다',
      ],
      [
        'aria-rowindex',
        'row',
        '전체에서의 위치. 1부터',
        '헤더 행이 1이면 첫 자료 행은 2다. 정렬하면 다시 매긴다',
      ],
      [
        'aria-posinset · aria-setsize',
        'feed의 article, 목록 항목, tree 항목',
        '묶음 안의 위치와 묶음의 크기',
        '표와 격자의 행에는 쓰지 않는다. 행 번호와 섞지 않는다',
      ],
    ],
    focus:
      '초점은 더 까다롭습니다. 초점을 가진 행을 문서에서 지우면 초점은 문서의 처음으로 돌아갑니다. 그래서 순서를 지킵니다. 옮겨 갈 행을 먼저 그리고, 그 요소가 생긴 것을 확인한 뒤에 초점을 옮기고, 그다음에 옛 행을 뺍니다. 활성 칸은 DOM 요소가 아니라 회차 ID로 기억하므로, 그 행이 창 밖에 있어도 상태는 남습니다. 그동안 Tab 정지는 보이는 첫 행이 대신 맡습니다.',
    steps: [
      '격자에 Tab으로 들어가 아래 화살표를 여덟 번쯤 누릅니다. 여섯 번째 행을 지나면 창이 한 행씩 따라오고 초점은 끊기지 않습니다.',
      '관찰 패널에서 전체 행 수(24)와 문서의 행 수(6)가 다르고, aria-rowcount가 25인 것을 봅니다.',
      '“다음 6개”를 누릅니다. 활성 셀의 회차는 그대로인데 그 행은 문서에 없습니다. Shift+Tab으로 격자에 돌아가면 보이는 첫 행에 멈춥니다.',
      '“좌석” 헤더로 정렬합니다. 그린 행이 바뀌고 aria-rowindex가 새 순서로 매겨집니다.',
      '행을 지웁니다. 전체 수와 aria-rowcount가 하나씩 줄고, 초점은 다음 행의 “삭제” 버튼으로 갑니다. 여섯 행 이하로 줄면 모든 행이 문서에 있으므로 두 속성이 사라집니다.',
    ],
    unknown:
      '전체 개수를 아직 모르는 때도 있습니다. 서버가 “다음 쪽이 있다”만 알려 주는 경우입니다. 그때는 aria-rowcount="-1"로 모른다고 알리고, 마지막 쪽을 받아 개수가 정해지면 실제 값으로 바꿉니다. 화면의 “전체 24개 가운데 13~18번째” 같은 글도 함께 바꿉니다.',
    limit:
      '여기서 확인하는 것은 DOM의 속성과 초점입니다. 스크린 리더의 읽기 커서가 창을 옮긴 뒤에도 같은 자리에 있는지는 DOM 검사로 보증할 수 없습니다. 읽기 커서가 있던 요소가 문서에서 사라지면 어디로 가는지는 보조기술마다 다르므로, 실제 조합으로 따로 확인합니다.',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        When every row is in the document, the browser computes the row count and positions itself.
        Rendering only part makes that computation wrong, so the author must tell. Give the grid the
        total rows with aria-rowcount and each row its position in the whole with aria-rowindex.
        Both count from 1 and include the header row. The example below is the grid of{' '}
        <PageLink locale={locale} id="grid-interaction" /> with only these two added.
      </>
    ),
    codeLabel: 'Row count and row numbers of a grid rendering 6 of 24 rows',
    caption: 'Attributes that tell row count and position',
    head: ['Attribute', 'Where', 'Value', 'Caution'],
    rows: [
      [
        'aria-rowcount',
        'grid, table, treegrid',
        'Total rows including headers',
        '-1 if the total is unknown; not used when all rows are in the document',
      ],
      [
        'aria-rowindex',
        'row',
        'Position in the whole, from 1',
        'If the header row is 1, the first data row is 2; renumber after sorting',
      ],
      [
        'aria-posinset and aria-setsize',
        'article in a feed, list items, tree items',
        'Position in a set and the size of the set',
        'Not used on table and grid rows; do not mix with row numbers',
      ],
    ],
    focus:
      'Focus is trickier. Removing the focused row from the document sends focus back to the start of the document. So keep an order: render the destination row first, confirm that the element exists, then move focus, and only then remove the old row. The active cell is remembered by session ID rather than a DOM element, so the state remains even while that row is outside the window. Meanwhile the first visible row takes the Tab stop.',
    steps: [
      'Tab into the grid and press Down Arrow about eight times. Past the sixth row the window follows one row at a time and focus is not broken.',
      'In the observation panel, see that the total rows (24) and the rows in the document (6) differ and that aria-rowcount is 25.',
      'Press “Next 6”. The active cell’s session is the same but that row is not in the document. Returning to the grid with Shift+Tab stops on the first visible row.',
      'Sort by the “Seats” header. The rendered rows change and aria-rowindex is numbered in the new order.',
      'Delete rows. The total and aria-rowcount drop by one each, and focus goes to the next row’s “Delete” button. At six rows or fewer every row is in the document, so both attributes disappear.',
    ],
    unknown:
      'Sometimes the total is not yet known, as when the server only says “there is a next page”. Then tell that it is unknown with aria-rowcount="-1", and change it to the real value once the last page arrives and the count is settled. Change visible text such as “rows 13 to 18 of 24” along with it.',
    limit:
      'What is checked here is DOM attributes and focus. Whether a screen reader’s reading cursor stays in the same place after the window moves cannot be guaranteed by DOM checks. Where the reading cursor goes when its element leaves the document differs by assistive technology, so verify with real combinations separately.',
  },
};

export const VirtualSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.virtual.id}>
      <DocH2 {...toc.virtual} />
      <p>{c.intro(locale)}</p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.focus}</p>
      <Steps items={c.steps} />
      <VirtualGridDemo />
      <p>{c.unknown}</p>
      <Callout variant="pitfall">{c.limit}</Callout>
    </section>
  );
};
