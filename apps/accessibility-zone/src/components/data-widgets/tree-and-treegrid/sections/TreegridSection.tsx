import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const code = {
  ko: `<table role="treegrid" aria-label="지역별 회차와 좌석">
  <tr role="row"><th scope="col">지역 · 회차</th><th scope="col">행사장</th> …</tr>
  <tr role="row" aria-level="1" aria-posinset="1" aria-setsize="2" aria-expanded="true">
    <td role="gridcell" tabindex="0">서울</td> <td role="gridcell" tabindex="-1"></td> …
  </tr>
  <tr role="row" aria-level="2" aria-posinset="1" aria-setsize="8">
    <td role="gridcell" tabindex="-1">S01</td> <td role="gridcell" tabindex="-1">…</td> …
  </tr>
</table>`,
  en: `<table role="treegrid" aria-label="Sessions and seats by region">
  <tr role="row"><th scope="col">Region and session</th><th scope="col">Venue</th> …</tr>
  <tr role="row" aria-level="1" aria-posinset="1" aria-setsize="2" aria-expanded="true">
    <td role="gridcell" tabindex="0">Seoul</td> <td role="gridcell" tabindex="-1"></td> …
  </tr>
  <tr role="row" aria-level="2" aria-posinset="1" aria-setsize="8">
    <td role="gridcell" tabindex="-1">S01</td> <td role="gridcell" tabindex="-1">…</td> …
  </tr>
</table>`,
};

const content = {
  ko: {
    intro:
      'treegrid에서는 왼쪽 · 오른쪽 화살표가 두 가지 일을 놓고 겨룹니다. 옆 칸으로 가는 일과 행을 펼치고 접는 일입니다. 그래서 먼저 초점을 행에 둘지 칸에 둘지를 정합니다. APG는 행 먼저, 칸 먼저, 칸만의 세 가지 모델을 예제로 보이고, 어느 것을 쓸지는 작성자가 고릅니다.',
    caption: '초점 모델과 화살표 (교육 예시)',
    head: ['모델', '오른쪽 · 왼쪽 화살표', '펼침 · 접힘'],
    rows: [
      [
        '행에 초점',
        '접힌 행을 펼치고 펼친 행을 접는다. 그 밖에는 행과 첫 칸 사이를 오간다',
        '화살표',
      ],
      [
        '칸에만 초점 (이 예제)',
        '언제나 옆 칸으로 옮긴다. 가장자리에서 멈춘다',
        '부모 행의 첫 칸에서 Enter, 또는 그 칸 누르기',
      ],
    ],
    choice:
      '이 예제는 칸에만 초점을 둡니다. 좌석처럼 열의 값을 읽고 견주는 것이 목적이라 칸 이동이 끊기지 않는 편이 낫다고 판단했습니다. 대신 펼침은 화살표가 아니라 Enter로 하고, 그 사실을 실습 안내에 적었습니다. 모든 열에서 화살표를 가로채 펼침에 쓰면 옆 칸으로 갈 방법이 사라집니다.',
    codeLabel: 'treegrid의 뼈대',
    note: 'aria-expanded는 자식 행을 가진 행(또는 그 행의 칸)에만 둡니다. 계층은 DOM의 중첩이 아니라 aria-level · aria-posinset · aria-setsize로 알립니다. 표의 행은 서로 겹칠 수 없기 때문입니다. 보조기술과 브라우저의 treegrid 지원은 조합마다 차이가 커서, 실제 보조기술로 확인하기 전에는 완성으로 보지 않습니다.',
  },
  en: {
    intro:
      'In a treegrid the Left and Right Arrow keys compete for two jobs: going to the next cell, and expanding and collapsing a row. So first decide whether focus goes on rows or on cells. APG shows three models in its examples, rows first, cells first, and cells only, and the author chooses which to use.',
    caption: 'Focus models and arrow keys (teaching example)',
    head: ['Model', 'Right and Left Arrow', 'Expanding and collapsing'],
    rows: [
      [
        'Focus on rows',
        'Expand a collapsed row and collapse an expanded one; otherwise move between the row and its first cell',
        'Arrow keys',
      ],
      [
        'Focus on cells only (this example)',
        'Always move to the next cell, stopping at the edges',
        'Enter on the first cell of a parent row, or pressing that cell',
      ],
    ],
    choice:
      'This example puts focus only on cells. The purpose is reading and comparing column values such as seats, so uninterrupted cell movement was judged better. Expansion is therefore done with Enter, not arrows, and the exercise instructions say so. Intercepting arrows in every column for expansion would leave no way to reach the next cell.',
    codeLabel: 'Skeleton of a treegrid',
    note: 'aria-expanded goes only on a row that has child rows (or a cell in it). Hierarchy is told with aria-level, aria-posinset, and aria-setsize, not DOM nesting, because table rows cannot nest. Support for treegrid varies widely across assistive technology and browser combinations, so do not consider it finished before checking with real assistive technology.',
  },
};

export const TreegridSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.treegrid.id}>
      <DocH2 {...toc.treegrid} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.choice}</p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <Callout variant="note">{c.note}</Callout>
    </section>
  );
};
