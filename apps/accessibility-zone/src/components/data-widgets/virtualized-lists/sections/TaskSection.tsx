import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';
import { Steps } from '@/components/shared/Steps';

import { CapstoneDemo } from '../demos/CapstoneDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        14장에서 따로 만든 것들을 한 과업으로 잇습니다. 회차 S17의 좌석 수 12를 15로 고치는
        일입니다. 찾기에는 <PageLink locale={locale} id="combobox-autocomplete" />의 늦은 응답
        막기가, 편집과 정렬에는 <PageLink locale={locale} id="grid-interaction" />의 격자가, 다시
        찾기에는 이 페이지의 렌더링 창이 쓰입니다. tree · 달력 · feed는 이 과업에 필요하지 않아 넣지
        않았습니다. 자료는 고정된 가상의 회차 24개이고, 페이지를 떠나면 남지 않습니다.
      </>
    ),
    steps: [
      '“S1”을 찾고(A), 응답하기 전에 “S17”을 찾습니다(B). 가상 서버에서 B에 먼저 응답한 뒤 A에 응답합니다. 결과가 S17 한 건으로 남고 “무시한 검색 응답”이 1건이 되는지 봅니다.',
      '“S17로 가기”를 누릅니다. 격자가 S17이 든 범위를 그리고, 초점이 S17의 회차 칸에 갑니다. 선택한 회차가 S17인지 확인합니다.',
      '좌석 칸으로 가서 Enter로 편집을 열고 15를 넣은 뒤 Escape를 누릅니다. 좌석이 12 그대로인지 확인합니다.',
      '다시 Enter로 열어 15를 넣고 Enter로 확정합니다. 좌석이 15가 되고 초점이 좌석 칸으로 돌아옵니다.',
      '“좌석” 헤더 버튼으로 오름차순 정렬합니다. S17의 위치가 바뀌어 그린 범위 밖으로 나갑니다. 선택은 그대로인지 봅니다.',
      '결과의 “S17로 가기”를 다시 누릅니다. 결과에 15석으로 보이고, 격자가 새 위치를 그려 초점이 S17에 닿습니다.',
      '과업 기록 여섯 칸을 적고 풀이와 견줍니다.',
    ],
    caption: '과업의 순간마다 기대하는 값 (교육 예시)',
    head: ['순간', 'S17의 좌석', '선택', '그린 행의 aria-rowindex', 'S17 행의 aria-rowindex'],
    rows: [
      ['처음', '12', '없음', '2~7', '문서에 없음'],
      ['“S17로 가기” 뒤', '12', 'S17', '13~18', '18'],
      ['편집을 취소한 뒤', '12', 'S17', '13~18', '18'],
      ['15로 확정한 뒤', '15', 'S17', '13~18', '18'],
      ['좌석 오름차순 정렬 뒤', '15', 'S17', '13~18', '문서에 없음'],
      ['다시 찾은 뒤', '15', 'S17', '4~9', '4'],
    ],
    alt: '대안 시나리오도 해 봅니다. S17 행의 “삭제”를 누르면 그 행이 사라집니다. 초점은 순서에서 다음 행의 “삭제” 버튼이 이어받고, 선택에서 S17이 빠지고, 검색 결과에서도 S17이 사라집니다. 없는 회차를 선택이나 결과로 남기지 않습니다. 행을 모두 지우면 “회차가 없습니다.”가 보이고 초점은 “처음 상태로” 버튼으로 갑니다.',
    differ:
      '기록에서 눈여겨볼 것은 네 가지가 서로 다르게 움직였다는 점입니다. 선택은 S17에 머물렀고, 활성 칸은 편집과 정렬 버튼을 따라 옮겨 갔고, 실제 포커스는 격자 밖의 버튼에도 있었고, 중간 로딩은 늦은 응답을 버렸습니다. 하나의 값으로 뭉쳤다면 정렬 한 번에 넷이 함께 어긋났을 것입니다.',
    limit:
      '이 과업으로 확인한 것은 DOM과 상태입니다. 스크린 리더가 창을 옮길 때 행 번호를 어떻게 읽는지, 터치 화면의 탐색 제스처로 편집기에 닿는지, 확대한 좁은 화면에서 편집기가 가려지지 않는지는 실제 환경에서 따로 확인합니다.',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        This joins what chapter 14 built separately into one task: correcting session S17’s seats
        from 12 to 15. Finding uses the late-response guard of{' '}
        <PageLink locale={locale} id="combobox-autocomplete" />, editing and sorting use the grid of{' '}
        <PageLink locale={locale} id="grid-interaction" />, and finding again uses this page’s
        rendering window. A tree, calendar, and feed are not needed for this task, so they are left
        out. The data is 24 fixed fictional sessions and does not remain after leaving the page.
      </>
    ),
    steps: [
      'Find “S1” (A), and before responding find “S17” (B). In the simulated server respond to B first, then to A. See that the result stays the single S17 and “Search responses ignored” becomes 1.',
      'Press “Go to S17”. The grid renders the range holding S17 and focus goes to S17’s session cell. Confirm the selected session is S17.',
      'Go to the seats cell, open editing with Enter, enter 15, and press Escape. Confirm the seats are still 12.',
      'Open it again with Enter, enter 15, and confirm with Enter. The seats become 15 and focus returns to the seats cell.',
      'Sort ascending with the “Seats” header button. S17’s position changes and it leaves the rendered range. See that the selection is unchanged.',
      'Press “Go to S17” in the results again. The result shows 15 seats, and the grid renders the new position so focus reaches S17.',
      'Fill in the six fields of the task record and compare with the solution.',
    ],
    caption: 'Expected values at each moment of the task (teaching example)',
    head: [
      'Moment',
      'Seats of S17',
      'Selection',
      'aria-rowindex of rendered rows',
      'aria-rowindex of the S17 row',
    ],
    rows: [
      ['At first', '12', 'None', '2 to 7', 'Not in the document'],
      ['After “Go to S17”', '12', 'S17', '13 to 18', '18'],
      ['After canceling the edit', '12', 'S17', '13 to 18', '18'],
      ['After confirming 15', '15', 'S17', '13 to 18', '18'],
      ['After sorting seats ascending', '15', 'S17', '13 to 18', 'Not in the document'],
      ['After finding again', '15', 'S17', '4 to 9', '4'],
    ],
    alt: 'Try the alternative scenario too. Pressing “Delete” on the S17 row removes it. Focus is taken over by the “Delete” button of the next row in order, S17 leaves the selection, and S17 also disappears from the search results. A session that no longer exists is not left as a selection or a result. Deleting every row shows “There are no sessions.” and focus goes to the “Reset” button.',
    differ:
      'What to notice in the record is that four things moved differently. The selection stayed on S17, the active cell followed editing and the sort button, real focus was also on buttons outside the grid, and loading in between discarded the late response. Had they been merged into one value, a single sort would have thrown all four off together.',
    limit:
      'What this task confirmed is the DOM and state. How a screen reader speaks row numbers when the window moves, whether touch exploration gestures reach the editor, and whether the editor stays unobscured on a zoomed narrow screen are verified separately in real environments.',
  },
};

export const TaskSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.task.id}>
      <DocH2 {...toc.task} />
      <p>{c.intro(locale)}</p>
      <Steps items={c.steps} />
      <CapstoneDemo />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.alt}</p>
      <p>{c.differ}</p>
      <Callout variant="pitfall">{c.limit}</Callout>
    </section>
  );
};
