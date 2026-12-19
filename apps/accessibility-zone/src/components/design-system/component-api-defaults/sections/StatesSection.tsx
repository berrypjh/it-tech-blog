import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '목록의 토글은 누르면 저장 요청을 보냅니다. 예시 정책은 저장이 성공할 때만 확정 상태를 바꾸는 것입니다. 그래서 aria-pressed는 확정된 값을 가리키고, 대기와 오류는 보이는 설명이 전합니다.',
    caption: 'S17 한 항목의 상태 전이 (예시 정책)',
    head: ['단계', '입력', 'S17의 aria-pressed', 'S17의 설명', 'S18', '보낸 요청 수'],
    rows: [
      ['1', '시작', 'false', '음소거 해제', 'false · 음소거 해제', '0'],
      [
        '2',
        'S17 토글을 누름',
        'false',
        '저장 중입니다. 확정된 상태는 음소거 해제입니다.',
        '그대로',
        '1',
      ],
      ['3', '대기 중에 S17 토글을 다시 누름', 'false', '저장 중 그대로', '그대로', '1 (늘지 않음)'],
      [
        '4',
        '모의 응답: 실패',
        'false',
        '저장하지 못했습니다. 음소거 해제 그대로입니다.',
        '그대로',
        '1',
      ],
      ['5', '다시 시도', 'false', '저장 중입니다. 확정된 상태는 음소거 해제입니다.', '그대로', '2'],
      ['6', '모의 응답: 성공', 'true', '음소거 적용', 'false · 음소거 해제', '2'],
    ],
    after:
      '모든 단계에서 S18의 이름, 설명, 눌림 상태는 바뀌지 않습니다. 두 항목은 서로 다른 id로 상태를 갖고, 순서를 바꿔도 상태는 id를 따라갑니다.',
    focusCaption: '초점과 안내의 계약',
    focusHead: ['상황', '초점', '안내'],
    focus: [
      ['토글을 키로 누름', '토글에 남습니다', '설명이 저장 중으로 바뀝니다'],
      [
        '사용자가 응답 버튼으로 가서 누름',
        '응답 버튼이 사라지므로 같은 항목의 토글로 옮깁니다',
        '실패나 완료를 상태 안내로 한 번 알립니다',
      ],
      [
        '“다시 시도”를 누름',
        '버튼이 사라지므로 같은 항목의 토글로 옮깁니다',
        '설명이 저장 중으로 바뀝니다',
      ],
      ['초점이 다른 곳에 있을 때 컨트롤이 사라짐', '옮기지 않습니다', '상태 안내만 바뀝니다'],
    ],
    focusAfter:
      '이 예제의 응답은 사용자가 버튼을 눌러야만 옵니다. 시간이 지나 저절로 오는 응답이 없으므로, 다른 항목에서 작업하는 도중에 초점을 빼앗기는 상황은 이 예제에서는 일어나지 않습니다. 실제 서비스에서는 응답이 언제든 올 수 있으니, 응답이 왔다는 이유만으로 초점을 옮기지 않는다는 줄을 계약에 남깁니다.',
    edgeCaption: '실습에 없는 경우의 계약 (정적)',
    edgeHead: ['경우', '계약'],
    edge: [
      [
        '항목이 하나만 남음',
        '목록 구조와 이름은 그대로 둡니다. 회차 이름을 이름에서 빼지 않습니다',
      ],
      [
        '목록이 비어 있음',
        '빈 목록임을 글로 알리고, 토글이 없다는 이유로 영역 제목을 지우지 않습니다',
      ],
      [
        '대기 중에 항목이 제거됨',
        '초점이 그 항목에 있었다면 목록의 제목이나 이웃 항목으로 옮깁니다',
      ],
    ],
  },
  en: {
    intro:
      'A toggle in the list sends a save request when pressed. The example policy is to change the confirmed state only when saving succeeds. So aria-pressed points at the confirmed value, and the visible description conveys waiting and error.',
    caption: 'State transitions for the one item S17 (example policy)',
    head: ['Step', 'Input', 'aria-pressed of S17', 'Description of S17', 'S18', 'Requests sent'],
    rows: [
      ['1', 'Start', 'false', 'not muted', 'false, not muted', '0'],
      [
        '2',
        'Press the S17 toggle',
        'false',
        'Saving. The confirmed state is not muted.',
        'Unchanged',
        '1',
      ],
      [
        '3',
        'Press the S17 toggle again while waiting',
        'false',
        'Still saving',
        'Unchanged',
        '1 (does not grow)',
      ],
      [
        '4',
        'Mock response: failure',
        'false',
        'Could not save. It stays not muted.',
        'Unchanged',
        '1',
      ],
      ['5', 'Retry', 'false', 'Saving. The confirmed state is not muted.', 'Unchanged', '2'],
      ['6', 'Mock response: success', 'true', 'muted', 'false, not muted', '2'],
    ],
    after:
      'At every step the name, description, and pressed state of S18 do not change. The two items hold state under different ids, and when the order changes the state follows the id.',
    focusCaption: 'Contract for focus and notices',
    focusHead: ['Situation', 'Focus', 'Notice'],
    focus: [
      ['The toggle is pressed by key', 'Stays on the toggle', 'The description changes to saving'],
      [
        'The user goes to a response button and presses it',
        'The response button disappears, so focus moves to the toggle of the same item',
        'A status notice announces the failure or completion once',
      ],
      [
        '“Retry” is pressed',
        'The button disappears, so focus moves to the toggle of the same item',
        'The description changes to saving',
      ],
      [
        'A control disappears while focus is elsewhere',
        'Not moved',
        'Only the status notice changes',
      ],
    ],
    focusAfter:
      'In this example a response comes only when the user presses a button. No response arrives by itself over time, so focus being taken away while working on another item does not happen here. In a real service a response can arrive at any time, so keep a line in the contract saying focus is not moved merely because a response arrived.',
    edgeCaption: 'Contract for cases not in the exercise (static)',
    edgeHead: ['Case', 'Contract'],
    edge: [
      [
        'Only one item remains',
        'Keep the list structure and the name. Do not drop the session name from the name',
      ],
      [
        'The list is empty',
        'Say in text that the list is empty, and do not remove the region heading because there is no toggle',
      ],
      [
        'An item is removed while waiting',
        'If focus was on that item, move it to the list heading or a neighboring item',
      ],
    ],
  },
};

export const StatesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.states.id}>
      <DocH2 {...toc.states} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <DocTable caption={c.focusCaption} head={c.focusHead} rows={c.focus} />
      <p>{c.focusAfter}</p>
      <DocTable caption={c.edgeCaption} head={c.edgeHead} rows={c.edge} />
    </section>
  );
};
