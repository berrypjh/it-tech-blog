import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = `<tr role="row">
  <th role="columnheader" scope="col"><button>회차</button></th>
  <th role="columnheader" scope="col" aria-sort="ascending"><button>좌석</button></th>
</tr>
<tr role="row" aria-selected="true">   <!-- 체크박스로 고른 행 · chosen with the checkbox -->
  <th role="rowheader" scope="row">S17</th>
  <td role="gridcell" tabindex="0">15</td> <!-- 활성 셀. 선택이 아니다 · active, not selected -->
</tr>`;

const content = {
  ko: {
    intro:
      '정렬하면 모든 행의 위치가 바뀝니다. 활성 셀과 선택을 “세 번째 행”처럼 위치로 기억하면, 정렬 뒤에 다른 회차를 가리키게 됩니다. 그래서 행은 회차 ID로, 열은 열 번호로 기억합니다.',
    caption: '자료가 바뀔 때 이 예제의 처리 (교육 예시)',
    head: ['바뀐 것', '활성 셀과 초점', '선택과 정렬 상태'],
    rows: [
      [
        '정렬',
        '초점은 누른 정렬 버튼에 남는다. 다음에 아래로 내려가면 새 순서의 첫 행으로 간다',
        'aria-sort는 지금 정렬된 열의 헤더 하나에만 둔다. 선택은 같은 ID에 남는다',
      ],
      [
        '좌석을 고쳐 정렬 위치가 바뀜',
        '고친 회차의 좌석 칸으로 돌아간다. 행이 옮겨졌어도 같은 ID를 따라간다',
        '그대로',
      ],
      [
        '행 삭제',
        '다음 행 → 이전 행의 삭제 버튼. 행이 없으면 격자 밖의 “처음 상태로” 버튼',
        '지운 행의 선택은 푼다',
      ],
      ['행이 하나 남음', '위아래 화살표는 헤더와 그 행 사이만 오간다', '그대로'],
      ['행이 없음', 'Tab 정지는 헤더 행에 남는다. 빈 상태는 글로 알린다', '선택 없음'],
    ],
    codeLabel: '정렬된 헤더와 고른 행에만 상태 두기',
    after: (locale: Locale) => (
      <>
        초점을 가진 요소가 사라질 때의 순서는 <PageLink locale={locale} id="focus-return-paths" />와
        같습니다. 옮긴 뒤에는 실제로 도착했는지 <code>document.activeElement</code>로 확인합니다.
      </>
    ),
    pitfall:
      '정렬하지 않은 열의 헤더에 aria-sort="none"을 모두 붙일 필요는 없습니다. 반대로 두 열에 동시에 오름차순을 적으면 어느 쪽이 지금 순서인지 알 수 없습니다. 정렬 방향은 색이나 아이콘만이 아니라 글자로도 보여 줍니다.',
  },
  en: {
    intro:
      'Sorting changes the position of every row. Remembering the active cell and selection by position, like “the third row”, makes them refer to a different session after sorting. So rows are remembered by session ID and columns by column number.',
    caption: 'How this example handles data changes (teaching example)',
    head: ['What changed', 'Active cell and focus', 'Selection and sort state'],
    rows: [
      [
        'Sorting',
        'Focus stays on the sort button pressed. Going down next reaches the first row of the new order',
        'aria-sort is only on the one header of the column sorted now. Selection stays with the same IDs',
      ],
      [
        'A corrected seat count changes the sort position',
        'Returns to the seats cell of the corrected session, following the same ID though the row moved',
        'Unchanged',
      ],
      [
        'Deleting a row',
        'The delete button of the next row, then the previous. With no rows, the “Reset” button outside the grid',
        'The deleted row’s selection is released',
      ],
      ['One row left', 'Up and Down move only between the header and that row', 'Unchanged'],
      [
        'No rows',
        'The Tab stop stays in the header row. The empty state is told in text',
        'No selection',
      ],
    ],
    codeLabel: 'State only on the sorted header and chosen rows',
    after: (locale: Locale) => (
      <>
        The order when the focused element disappears is the same as in{' '}
        <PageLink locale={locale} id="focus-return-paths" />. After moving, confirm with{' '}
        <code>document.activeElement</code> that focus really arrived.
      </>
    ),
    pitfall:
      'There is no need to put aria-sort="none" on every unsorted header. Conversely, writing ascending on two columns at once makes it impossible to tell which is the current order. Show the sort direction in text too, not only by color or icon.',
  },
};

export const StateSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.state.id}>
      <DocH2 {...toc.state} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.codeLabel} code={code} tone="good" />
      <p>{c.after(locale)}</p>
      <Callout variant="pitfall">{c.pitfall}</Callout>
    </section>
  );
};
