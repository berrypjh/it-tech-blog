import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = `// 활성 셀은 배열 위치가 아니라 행의 ID와 열 번호다 · the active cell is a row ID and a column
const [active, setActive] = useState({ rowId: 'header', col: 1 });

const target = (cell) => ({
  tabIndex: cell.rowId === active.rowId && cell.col === active.col ? 0 : -1,
  onFocus: () => setActive(cell), // 누르기로 옮겨도 따라간다 · follows pointer focus too
});

<td role="gridcell" {...target({ rowId: 'S17', col: 3 })}>12</td>
<td role="gridcell"><button {...target({ rowId: 'S17', col: 4 })}>삭제</button></td>`;

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        격자 안에서 초점을 받을 수 있는 요소는 많지만 Tab 순서에는 하나만 듭니다.{' '}
        <PageLink locale={locale} id="composite-focus" />의 roving tabindex를 행과 열 두 방향으로
        넓힌 것입니다. 처음 들어올 때는 정해 둔 한 칸에서 시작하고, 나갔다 돌아오면 마지막으로 있던
        칸으로 돌아옵니다.
      </>
    ),
    codeLabel: '활성 셀 하나만 Tab 순서에 두기',
    where:
      '칸 안에 무엇이 있느냐에 따라 초점을 받는 요소가 달라집니다. APG는 아래 두 조합을 권합니다.',
    caption: '칸의 내용과 초점을 받는 요소',
    head: ['칸의 내용', '초점을 받는 요소', '이 예제의 칸'],
    rows: [
      ['글자만 있다', '칸 자체 (td · th에 tabindex)', '회차 · 행사장 · 좌석'],
      [
        '화살표를 쓰지 않는 컨트롤 하나',
        '그 컨트롤. Enter와 Space는 컨트롤의 것이다',
        '선택 체크박스, 정렬 버튼, 삭제 버튼',
      ],
    ],
    pitfall:
      '활성 셀은 “키보드가 지금 있는 곳”일 뿐 선택이 아닙니다. 활성 셀에 aria-selected를 주면 화살표를 누를 때마다 선택이 바뀌었다고 전해집니다. 이 예제에서 aria-selected="true"는 체크박스로 고른 행에만 있습니다.',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        Many elements in a grid can receive focus, but only one is in the Tab order. It is the
        roving tabindex of <PageLink locale={locale} id="composite-focus" /> extended in two
        directions, rows and columns. On first entry it starts at one set cell, and on return it
        comes back to the cell it was last on.
      </>
    ),
    codeLabel: 'Keeping only the active cell in the Tab order',
    where:
      'Which element receives focus depends on what the cell holds. APG recommends the two combinations below.',
    caption: 'Cell content and the element that receives focus',
    head: ['Cell content', 'Element that receives focus', 'Cells in this example'],
    rows: [
      ['Text only', 'The cell itself (tabindex on td or th)', 'Session, venue, seats'],
      [
        'One control that does not use arrow keys',
        'That control; Enter and Space belong to it',
        'Selection checkbox, sort buttons, delete button',
      ],
    ],
    pitfall:
      'The active cell is only “where the keyboard is now”, not a selection. Giving the active cell aria-selected conveys that selection changed on every arrow press. In this example aria-selected="true" is only on rows chosen with the checkbox.',
  },
};

export const FocusSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.focus.id}>
      <DocH2 {...toc.focus} />
      <p>{c.intro(locale)}</p>
      <CodeBlock label={c.codeLabel} code={code} tone="good" />
      <p>{c.where}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="pitfall">{c.pitfall}</Callout>
    </section>
  );
};
