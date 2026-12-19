import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const code = {
  ko: `<table role="grid" aria-label="회차 편집 (교육 예시)">
  <tr>
    <th scope="col"><button tabindex="-1">회차</button></th>
    <th scope="col" tabindex="-1">좌석</th>
  </tr>
  <tr aria-selected="false">
    <th scope="row" tabindex="-1">S17</th>
    <td tabindex="0">12</td>   <!-- Tab은 여기 한 곳에만 멈춘다 -->
  </tr>
</table>`,
  en: `<table role="grid" aria-label="Edit sessions (teaching example)">
  <tr>
    <th scope="col"><button tabindex="-1">Session</button></th>
    <th scope="col" tabindex="-1">Seats</th>
  </tr>
  <tr aria-selected="false">
    <th scope="row" tabindex="-1">S17</th>
    <td tabindex="0">12</td>   <!-- Tab stops only here -->
  </tr>
</table>`,
};

const content = {
  ko: {
    intro:
      'grid는 셀 하나하나가 조작 대상일 때 씁니다. 좌석 수를 스무 칸 고쳐야 하는데 칸마다 Tab이 멈춘다면 표를 지나가는 데만 수십 번을 눌러야 합니다. grid는 Tab 정지를 하나로 줄이고 화살표로 셀을 오가게 합니다. 그 대가로 아래를 모두 작성자가 맡습니다.',
    caption: 'grid를 쓰면 작성자가 맡는 것',
    head: ['맡는 것', '내용'],
    rows: [
      ['Tab 정지 하나', '격자 안의 초점 받을 요소 가운데 하나만 tabindex="0"으로 둔다'],
      ['셀 이동', '화살표 · Home · End. 끝에서 돌아가지 않는다'],
      ['셀 안의 조작', '편집에 들어가고 나오는 키, 셀 안 버튼과의 구분'],
      ['상태', '선택한 행의 aria-selected, 정렬된 헤더의 aria-sort'],
      ['자료가 바뀔 때', '정렬 · 삭제 뒤에도 같은 행을 가리키도록 고정 ID로 추적'],
    ],
    codeLabel: 'grid의 뼈대',
    after:
      '고칠 칸이 한두 개뿐이라면 grid 대신 행마다 “수정” 버튼을 둔 네이티브 table이 더 낫습니다. grid를 고르는 이유는 모양이 아니라 셀을 오가는 작업의 양입니다.',
  },
  en: {
    intro:
      'A grid is for when each cell is something to operate. If twenty seat counts must be corrected and Tab stops on every cell, just getting past the table takes dozens of presses. A grid cuts the Tab stops to one and lets arrow keys move among cells. In exchange the author takes on everything below.',
    caption: 'What the author takes on with a grid',
    head: ['Responsibility', 'What it involves'],
    rows: [
      ['One Tab stop', 'Only one focusable element in the grid has tabindex="0"'],
      ['Cell movement', 'Arrow keys, Home, and End; no wrapping at the edges'],
      [
        'Operating inside a cell',
        'Keys to enter and leave editing, kept apart from buttons inside cells',
      ],
      ['State', 'aria-selected on selected rows, aria-sort on the sorted header'],
      [
        'When data changes',
        'Track by fixed ID so the same row is still referred to after sorting or deleting',
      ],
    ],
    codeLabel: 'Skeleton of a grid',
    after:
      'If only one or two cells need correcting, a native table with an “Edit” button per row is better than a grid. The reason to choose a grid is not its look but the amount of work moving among cells.',
  },
};

export const GridSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.grid.id}>
      <DocH2 {...toc.grid} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.codeLabel} code={code[locale]} />
      <p>{c.after}</p>
    </section>
  );
};
