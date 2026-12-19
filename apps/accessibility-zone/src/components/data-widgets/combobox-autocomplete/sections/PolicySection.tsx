import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const code = `<!-- 후보를 누를 때 입력 칸이 초점을 잃지 않게 한다 · keep focus in the input on press -->
<div role="option" onmousedown="event.preventDefault()" onclick="commit(city)">…</div>`;

const content = {
  ko: {
    intro:
      '입력한 글자가 “서울”이고 화살표가 “서울” 후보를 가리켜도, 사용자가 확정하기 전까지 값은 이전 그대로입니다. 그래서 이 예제는 확정한 값을 입력 칸 밖에 따로 보여 주고, 어떤 조작이 값을 바꾸는지를 하나로 정했습니다. 왼쪽 칸은 APG가 적은 동작이고, 오른쪽 칸은 이 예제의 정책입니다.',
    caption: 'APG가 적은 키와 이 예제의 정책 (교육 예시)',
    head: ['조작', 'APG Combobox 패턴', '이 예제'],
    rows: [
      [
        '아래 · 위 화살표',
        '후보 목록으로 이동. 위 화살표는 선택 사항',
        '후보를 가리킨다. 끝에서 멈춘다. 닫혀 있을 때 아래 화살표는 지금 글자로 다시 검색한다',
      ],
      [
        'Enter',
        '가리키는 후보를 받아들이고 닫는다',
        '가리키는 후보가 있을 때만 확정한다. 없으면 아무것도 막지 않는다',
      ],
      [
        'Escape',
        '보이는 후보 목록을 닫는다. 닫혀 있을 때 입력을 비우는 것은 선택 사항',
        '가리키던 후보를 버리고 닫는다. 입력한 글자는 남기고, 확정한 값은 바꾸지 않는다',
      ],
      [
        'Tab · 다른 곳 누르기',
        '입력 칸은 Tab 순서에 있다. 떠날 때의 값은 자동 선택 방식에서만 정해 둠',
        '확정하지 않는다. 입력 칸의 글자를 확정한 값으로 되돌리고 닫는다. Tab을 가두지 않는다',
      ],
      ['후보 누르기 · 터치', '적지 않음', '그 후보를 확정한다'],
      [
        'Home · End · 좌우 화살표 · 복사 · 붙여넣기',
        'Home · End는 선택 사항. 편집 가능한 combobox에서는 커서를 옮길 수 있다',
        '맡지 않는다. 입력 칸의 편집 키로 그대로 동작한다',
      ],
    ],
    blur: '포인터로 후보를 누르면 누르는 순간 입력 칸이 초점을 잃고, 그 뒤에 click이 옵니다. “떠나면 닫는다”는 처리가 먼저 실행되면 누른 후보가 사라져 선택을 잃습니다. 이 예제는 후보의 mousedown에서 기본 동작을 막아 초점을 입력 칸에 그대로 둡니다.',
    codeLabel: '누르는 순간 초점을 잃지 않게 하기',
    note: '떠날 때 가리키던 후보를 값으로 삼는 설계도 있습니다(APG의 자동 선택 방식). 그 설계에서는 Tab만 눌러도 값이 바뀌므로, 사용자가 고르지 않은 값이 들어가도 괜찮은 경우에만 씁니다. 어느 쪽이든 안내 글과 실제 동작이 같아야 합니다.',
  },
  en: {
    intro:
      'Even when the typed text is “Seoul” and the arrow keys point at the “Seoul” suggestion, the value stays as before until the user commits. So this example shows the committed value separately outside the input, and settled in one place which actions change the value. The left column is the behavior APG describes; the right is this example’s policy.',
    caption: 'Keys APG describes and this example’s policy (teaching example)',
    head: ['Action', 'APG Combobox pattern', 'This example'],
    rows: [
      [
        'Down and Up Arrow',
        'Move into the suggestion list; Up Arrow is optional',
        'Point at a suggestion, stopping at the ends. When closed, Down Arrow searches again with the current text',
      ],
      [
        'Enter',
        'Accepts the suggestion pointed at and closes',
        'Commits only when a suggestion is pointed at; otherwise nothing is blocked',
      ],
      [
        'Escape',
        'Dismisses the visible popup; clearing the input when already closed is optional',
        'Discards the suggestion pointed at and closes. The typed text stays and the committed value does not change',
      ],
      [
        'Tab or pressing elsewhere',
        'The input is in the Tab sequence; the value on leaving is defined only for automatic selection',
        'Does not commit. The text in the input reverts to the committed value and the list closes. Tab is not trapped',
      ],
      ['Pressing or tapping a suggestion', 'Not described', 'Commits that suggestion'],
      [
        'Home, End, Left and Right Arrow, copy, paste',
        'Home and End are optional; in an editable combobox they may move the cursor',
        'Not handled; they work as the input’s editing keys',
      ],
    ],
    blur: 'When a suggestion is pressed with a pointer, the input loses focus at the moment of pressing, and click comes after. If the “close on leaving” handling runs first, the pressed suggestion disappears and the selection is lost. This example prevents the default action on the suggestion’s mousedown so focus stays in the input.',
    codeLabel: 'Not losing focus at the moment of pressing',
    note: 'Some designs take the suggestion pointed at as the value on leaving (APG’s automatic selection). There, pressing Tab alone changes the value, so use it only where a value the user did not choose is acceptable. Either way the guidance text and the real behavior must match.',
  },
};

export const PolicySection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.policy.id}>
      <DocH2 {...toc.policy} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.blur}</p>
      <CodeBlock label={c.codeLabel} code={code} tone="good" />
      <Callout variant="note">{c.note}</Callout>
    </section>
  );
};
