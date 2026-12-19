import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { RegionTreeDemo } from '../demos/RegionTreeDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '지역 셋, 행사장 여섯, 회차 스물넷의 나무입니다. 처음에는 모두 접혀 있어 문서에는 가지가 셋뿐입니다.',
    steps: [
      'Tab으로 들어가 첫 지역에서 오른쪽 화살표를 누릅니다. 펼쳐지고 초점은 그대로입니다. 한 번 더 누르면 첫 행사장으로 갑니다.',
      '행사장도 펼치고 들어가, 회차에서 Enter를 눌러 고릅니다. 위아래로 움직여도 선택은 그대로입니다.',
      '왼쪽 화살표를 눌러 행사장으로 돌아가고, 한 번 더 눌러 접습니다. “선택한 회차” 글과 Tab이 멈출 가지를 읽습니다.',
      '“모두 접기”를 누른 뒤 Shift+Tab으로 나무에 돌아가, 보이는 조상에서 다시 시작하는지 봅니다.',
      '마지막 지역을 펼치고, 응답을 보내기 전에 왼쪽 화살표로 접은 다음 성공 응답을 보냅니다. 다시 펼쳐지지 않습니다.',
      '“처음 상태로” 뒤에 실패 응답 → 다시 펼치기, 빈 응답도 해 봅니다.',
      '회차를 고르고 “선택한 회차 삭제”를 누른 뒤, 나무로 돌아가 Tab이 멈추는 가지를 봅니다.',
    ],
    caption: '자식이 늦게 올 때 이 예제의 처리 (교육 예시)',
    head: ['상황', '나무', '알림'],
    rows: [
      [
        '펼쳤고 응답을 기다림',
        'aria-expanded="true", 자식은 아직 없음. 그 가지에 aria-busy',
        '불러오는 중',
      ],
      ['성공', '자식이 생긴다. 초점은 옮기지 않는다', '비운다'],
      ['응답 전에 접음 → 성공', '자식은 채우되 접힌 채로 둔다', '비운다'],
      ['자식 없음', '끝 가지로 바꾸고 aria-expanded를 뗀다', '등록된 행사장이 없다는 글'],
      ['실패', '접힌 상태로 되돌린다. 다시 펼치면 새로 요청한다', '불러오지 못했다는 글'],
    ],
    after:
      '불러오는 중 · 없음 · 실패는 가지로 만들지 않고 나무 밖의 글로 알립니다. 가지로 만들면 화살표가 그 위에 멈추고, 고를 수 있는 항목으로 전해집니다.',
  },
  en: {
    intro:
      'A tree of three regions, six venues, and twenty-four sessions. At first everything is collapsed, so the document holds only three nodes.',
    steps: [
      'Tab in and press Right Arrow on the first region. It expands and focus stays. Press again to go to the first venue.',
      'Expand the venue too and go inside, then press Enter on a session to choose it. Moving up and down leaves the selection as is.',
      'Press Left Arrow to return to the venue, and once more to collapse it. Read the “Selected session” text and the node where Tab stops.',
      'Press “Collapse all”, then return to the tree with Shift+Tab and see it start again at a visible ancestor.',
      'Expand the last region, collapse it with Left Arrow before sending a response, then send a success response. It does not reopen.',
      'After “Reset”, also try a failure response then expanding again, and an empty response.',
      'Choose a session, press “Delete selected session”, then return to the tree and see where Tab stops.',
    ],
    caption: 'How this example handles late children (teaching example)',
    head: ['Situation', 'Tree', 'Notice'],
    rows: [
      [
        'Expanded and waiting for a response',
        'aria-expanded="true" with no children yet; aria-busy on that node',
        'Loading',
      ],
      ['Success', 'Children appear; focus does not move', 'Emptied'],
      [
        'Collapsed before the response, then success',
        'Children are filled but it stays collapsed',
        'Emptied',
      ],
      [
        'No children',
        'Becomes an end node and aria-expanded is removed',
        'Text saying there are no registered venues',
      ],
      [
        'Failure',
        'Reverts to collapsed; expanding again sends a new request',
        'Text saying loading failed',
      ],
    ],
    after:
      'Loading, none, and failure are not made into nodes but told in text outside the tree. As nodes, the arrow keys would stop on them and they would be conveyed as items to choose.',
  },
};

export const TreePracticeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.treePractice.id}>
      <DocH2 {...toc.treePractice} />
      <p>{c.intro}</p>
      <Steps items={c.steps} />
      <RegionTreeDemo />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
    </section>
  );
};
