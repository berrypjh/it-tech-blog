import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const bad = {
  ko: `// 첫 터치를 보고 "터치 기기"로 정해 버린다
window.addEventListener('touchstart', () => {
  document.body.classList.add('touch-only'); // 포커스 표시를 숨긴다
  list.removeEventListener('keydown', onKeyDown); // 키보드 조작을 뗀다
}, { once: true });`,
  en: `// Sees the first touch and decides it is a "touch device"
window.addEventListener('touchstart', () => {
  document.body.classList.add('touch-only'); // hides the focus indicator
  list.removeEventListener('keydown', onKeyDown); // removes keyboard handling
}, { once: true });`,
};

const good = {
  ko: `// 입력 방식을 묻지 않는다. 버튼의 click 하나가 터치 · 마우스 · 키보드 · 음성을 모두 받는다
upButton.addEventListener('click', () => move(id, -1));
downButton.addEventListener('click', () => move(id, +1));

// 끌기는 덧붙인 길이다. 손잡이의 포인터 이벤트만 따로 듣는다
grip.addEventListener('pointerdown', startDrag);`,
  en: `// Does not ask about the input method; one click on the button takes touch, mouse, keyboard, and voice
upButton.addEventListener('click', () => move(id, -1));
downButton.addEventListener('click', () => move(id, +1));

// Dragging is an added path; only the handle listens to pointer events
grip.addEventListener('pointerdown', startDrag);`,
};

const content = {
  ko: {
    intro:
      '터치 화면이 달린 노트북, 키보드를 연결한 태블릿처럼 한 기기에 입력 방식이 여럿 있습니다. 첫 입력이 터치였다고 해서 그 뒤의 마우스 · 키보드 · 포커스를 영영 배제하면, 방식을 바꾸는 순간 과업이 끊깁니다. 관련 기준은 수준이 서로 다르므로 나눠 적습니다.',
    caption: '입력 방식에 관한 세 기준',
    head: ['기준', '수준', '요구'],
    rows: [
      ['2.5.3 Label in Name', 'A', '글자 라벨이 있는 컴포넌트의 이름에 보이는 글자가 들어 있음'],
      ['2.1.1 Keyboard', 'A', '모든 기능을 키보드 인터페이스로 조작할 수 있음'],
      [
        '2.5.6 Concurrent Input Mechanisms',
        'AAA',
        '플랫폼에서 쓸 수 있는 입력 방식의 사용을 제한하지 않음. 필수이거나 보안 또는 사용자 설정을 지키기 위한 제한은 예외',
      ],
    ],
    badLabel: '피할 코드: 첫 터치로 다른 입력을 배제',
    goodLabel: '입력 방식을 가리지 않는 한 가지 실행 경로',
    switch:
      '외부 키보드와 스위치는 화면의 컨트롤을 차례로 가리키고 실행하는 방식으로 쓰입니다. 그래서 준비할 것은 같습니다. 네이티브 버튼을 쓰고, DOM 순서를 읽는 순서와 맞추고, 조작한 뒤에도 초점이 같은 항목에 남게 합니다. 끝에 닿은 버튼을 disabled로 바꾸면 초점이 사라지므로, aria-disabled로 상태만 알리고 초점은 그대로 둡니다.',
  },
  en: {
    intro:
      'One device often has several input methods: a laptop with a touch screen, a tablet with a keyboard attached. Excluding mouse, keyboard, and focus forever because the first input was touch breaks the task the moment someone switches. The related criteria sit at different levels, so list them apart.',
    caption: 'Three criteria on input methods',
    head: ['Criterion', 'Level', 'Requirement'],
    rows: [
      [
        '2.5.3 Label in Name',
        'A',
        'For components with text labels, the name contains the visible text',
      ],
      ['2.1.1 Keyboard', 'A', 'All functionality is operable through a keyboard interface'],
      [
        '2.5.6 Concurrent Input Mechanisms',
        'AAA',
        'Use of input modalities available on the platform is not restricted, except where essential, required for security, or required to respect user settings',
      ],
    ],
    badLabel: 'Code to avoid: excluding other input after the first touch',
    goodLabel: 'One activation path that does not care about the input method',
    switch:
      'External keyboards and switches are used by pointing at controls on screen in turn and activating them. So the preparation is the same: use native buttons, match DOM order to reading order, and keep focus on the same item after operating. Turning a button that reached the end into disabled drops focus, so tell the state with aria-disabled and leave focus where it is.',
  },
};

export const ConcurrentSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.concurrent.id}>
      <DocH2 {...toc.concurrent} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.badLabel} code={bad[locale]} tone="bad" />
      <CodeBlock label={c.goodLabel} code={good[locale]} tone="good" />
      <p>{c.switch}</p>
    </section>
  );
};
