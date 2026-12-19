import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';
import { Steps } from '@/components/shared/Steps';

import { ReorderList } from '../../shared/ReorderList';
import { getToc } from '../toc';

const code = {
  ko: `const moveItem = (order, from, to) => {
  // 같은 자리이거나 범위를 벗어나면 받은 순서를 그대로 돌려준다
  if (from === to || from < 0 || to < 0 || from >= order.length || to >= order.length) {
    return order;
  }
  const next = [...order];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
};

moveItem(['A', 'B', 'C'], 1, 2); // ['A', 'C', 'B']
moveItem(['A', 'C', 'B'], 2, 3); // 그대로 — 끝
moveItem(['A'], 0, 1);           // 그대로 — 한 항목
moveItem([], 0, 1);              // 그대로 — 빈 목록`,
  en: `const moveItem = (order, from, to) => {
  // Same place or out of range: return the given order as is
  if (from === to || from < 0 || to < 0 || from >= order.length || to >= order.length) {
    return order;
  }
  const next = [...order];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
};

moveItem(['A', 'B', 'C'], 1, 2); // ['A', 'C', 'B']
moveItem(['A', 'C', 'B'], 2, 3); // unchanged — the end
moveItem(['A'], 0, 1);           // unchanged — a single item
moveItem([], 0, 1);              // unchanged — an empty list`,
};

const instructions = {
  ko: 'B를 끌다가 취소하고, “B 아래로”를 한 번 누른 뒤, 키보드로 “B 위로”를 실행하세요. 같은 순서를 한 번 더 반복합니다. 가상의 행사입니다.',
  en: 'Cancel a drag of B, press “Move B down” once, then activate “Move B up” by keyboard. Repeat the same sequence once more. The event is fictional.',
};

const content = {
  ko: {
    intro:
      '이 장을 과업 하나로 마칩니다. 과업은 “입력 방식을 바꿔 가며 행사 순서를 고치고 되돌린다”입니다. 목록과 그 로직은 ',
    introEnd:
      '의 것을 그대로 씁니다. 단계마다 결과를 먼저 예상하고, 관찰 값의 DOM 순서 · 바뀐 횟수 · 초점과 견주어 보세요.',
    steps: [
      '포인터로 B의 “끌기” 손잡이를 누른 채 C 아래로 끌다가 Escape를 누르거나 목록 밖에서 뗍니다. 순서가 A, B, C 그대로이고 바뀐 횟수가 0인지 봅니다.',
      '“B 아래로”를 한 번 탭하거나 클릭합니다. 순서가 A, C, B가 되고 알림 글이 “B, 3개 중 3번째”인지 확인합니다.',
      '키보드로 넘어갑니다. Tab과 Shift+Tab으로 “B 위로”에 가서 Enter를 누릅니다. 순서가 A, B, C로 돌아오고 알림 글이 “B, 3개 중 2번째”인지 봅니다.',
      '초점이 “B 위로”에 남아 있는지 확인합니다. 같은 항목을 이어서 조작할 수 있어야 합니다.',
      '1에서 3까지를 한 번 더 반복합니다. 바뀐 횟수가 4이고 순서가 A, B, C인지 봅니다.',
      '“B 아래로”를 두 번 연달아 실행합니다. 두 번째에는 끝이라 순서가 그대로이고 초점이 버튼에 남는지 확인합니다.',
    ],
    solutionIntro:
      '화면의 목록은 항목이 셋입니다. 끝 · 빈 목록 · 한 항목 · 거듭 누르기는 같은 함수의 결과로 풀이해 둡니다.',
    reveal: '풀이 보기',
    codeLabel: '두 길이 함께 쓰는 순서 함수',
    caption: '경계와 반복의 풀이 (교육용 모델)',
    head: ['경우', '순서', '초점과 알림'],
    rows: [
      ['끝 항목의 “아래로”', '그대로', '버튼은 aria-disabled이고 초점이 남음. 새 알림 없음'],
      ['빈 목록', '그대로', '버튼과 손잡이가 없음. 목록이 비었다는 글을 본문에 둠'],
      ['한 항목', '그대로', '두 버튼 모두 aria-disabled. 끌어도 놓을 다른 자리가 없음'],
      [
        '같은 버튼을 빠르게 두 번',
        '누를 때마다 한 칸, 끝에서 멈춤',
        '바뀐 횟수만큼만 알림. 끝에서는 알림 없음',
      ],
      ['끌기를 취소한 뒤의 늦은 뗌', '그대로', '끝난 끌기의 이벤트는 무시함'],
    ],
  },
  en: {
    intro:
      'The chapter ends with one task: “fix the event order and put it back while changing input methods.” The list and its logic are those of ',
    introEnd:
      ' as is. Predict the result at each step, then compare with the DOM order, change count, and focus in the observed values.',
    steps: [
      'With a pointer, press the “Drag” handle of B, drag below C, then press Escape or release outside the list. See the order stay A, B, C with a change count of 0.',
      'Tap or click “Move B down” once. Check that the order becomes A, C, B and the notice reads “B, 3 of 3”.',
      'Switch to the keyboard. Go to “Move B up” with Tab and Shift+Tab and press Enter. See the order return to A, B, C and the notice read “B, 2 of 3”.',
      'Check that focus stays on “Move B up”. You should be able to keep operating the same item.',
      'Repeat steps 1 to 3 once more. See a change count of 4 and the order A, B, C.',
      'Activate “Move B down” twice in a row. Check that the second time the order stays because it is at the end, with focus still on the button.',
    ],
    solutionIntro:
      'The list on screen has three items. The end, an empty list, a single item, and repeated presses are solved as results of the same function.',
    reveal: 'Show the solution',
    codeLabel: 'The order function both paths share',
    caption: 'Solution for boundaries and repetition (teaching model)',
    head: ['Case', 'Order', 'Focus and notice'],
    rows: [
      [
        '“Down” on the last item',
        'Unchanged',
        'The button is aria-disabled and keeps focus; no new notice',
      ],
      ['Empty list', 'Unchanged', 'No buttons or handles; the page states that the list is empty'],
      [
        'Single item',
        'Unchanged',
        'Both buttons are aria-disabled; dragging has no other place to drop',
      ],
      [
        'The same button twice quickly',
        'One step per press, stopping at the end',
        'Notices only for actual changes; none at the end',
      ],
      [
        'A late release after canceling a drag',
        'Unchanged',
        'Events of a finished drag are ignored',
      ],
    ],
  },
};

export const TaskSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.task.id}>
      <DocH2 {...toc.task} />
      <p>
        {c.intro}
        <PageLink locale={locale} id="gesture-alternatives" />
        {c.introEnd}
      </p>
      <Steps items={c.steps} />
      <ReorderList instructions={instructions} />
      <p>{c.solutionIntro}</p>
      <details className="my-xl rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
        <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      </details>
    </section>
  );
};
