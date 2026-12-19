import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const bad = {
  ko: `// 누르는 순간 저장한다. 잘못 누르면 물릴 틈이 없다
button.addEventListener('pointerdown', save);

// 같은 일을 두 곳에서 실행한다. 한 번 눌러 두 번 바뀐다
button.addEventListener('pointerup', toggle);
button.addEventListener('click', toggle);`,
  en: `// Saves the moment it is pressed; a wrong press cannot be backed out
button.addEventListener('pointerdown', save);

// Runs the same thing in two places; one press changes twice
button.addEventListener('pointerup', toggle);
button.addEventListener('click', toggle);`,
};

const good = {
  ko: `// 실행은 click 한 곳. 누른 채 밖에서 떼면 click이 생기지 않는다
button.addEventListener('click', () => {
  saved = !saved;
  showUndo();
});

// 끝난 뒤에는 되돌리기로 직전 상태를 되찾는다
undoButton.addEventListener('click', () => {
  saved = !saved;
});`,
  en: `// Runs in one click handler; releasing outside produces no click
button.addEventListener('click', () => {
  saved = !saved;
  showUndo();
});

// Afterward, undo brings back the previous state
undoButton.addEventListener('click', () => {
  saved = !saved;
});`,
};

const content = {
  ko: {
    intro:
      '손가락이 떨리거나 화면이 밀리면 원하지 않은 곳을 누르게 됩니다. 2.5.2 Pointer Cancellation(A)은 단일 포인터로 조작하는 기능이 아래 네 조건 가운데 적어도 하나를 지키라고 요구합니다. 넷은 서로 다른 길이므로 어느 것으로 충족하는지 따로 적습니다.',
    caption: '2.5.2의 네 조건 (적어도 하나)',
    head: ['조건', '뜻', '즐겨찾기 버튼에 대입하면'],
    rows: [
      [
        '누를 때 실행하지 않음',
        '누르는 사건(down-event)으로는 기능의 어느 부분도 실행하지 않음',
        '누르기만 해서는 저장하지 않음',
      ],
      [
        '중지 또는 실행 취소',
        '뗄 때(up-event) 완료하고, 완료 전에 중지하거나 완료 뒤에 되돌리는 방법이 있음',
        '밖에서 떼면 실행되지 않고, 실행 뒤에는 “되돌리기”가 있음',
      ],
      [
        '뗄 때 반전',
        '뗄 때 앞선 누름의 결과를 되돌림',
        '누르는 동안만 미리 보기를 띄우고 떼면 닫는 경우',
      ],
      [
        '필수',
        '누를 때 완료하는 것이 필수',
        '화면 건반처럼 키 누름을 흉내 내는 기능. 즐겨찾기에는 해당하지 않음',
      ],
    ],
    click:
      '브라우저의 click은 누르고 같은 요소에서 뗐을 때 생깁니다. 그래서 네이티브 버튼의 click에서만 실행하면 대개 첫 두 조건을 함께 지킵니다. Understanding 문서도 플랫폼의 일반 활성화 · click 이벤트를 쓰는 방법을 권합니다.',
    badLabel: '피할 코드: 누르는 순간 실행하거나 두 번 실행',
    goodLabel: 'click 한 곳에서 실행하고 되돌리기 제공',
    calloutTitle: 'pointercancel 리스너를 달았다고 기준을 지킨 것은 아닙니다',
    callout:
      'pointercancel은 브라우저가 포인터 흐름을 거둘 때(예: 스크롤로 넘어갈 때) 알려 주는 이벤트입니다. 이 기준이 묻는 것은 리스너가 있는지가 아니라, 누르는 사건이 기능을 실행하는지와 사용자가 중지하거나 되돌릴 수 있는지입니다.',
  },
  en: {
    intro:
      'A trembling finger or a shifting screen leads to pressing the wrong place. 2.5.2 Pointer Cancellation (A) requires that functionality operated with a single pointer keep at least one of the four conditions below. The four are different paths, so record which one you rely on.',
    caption: 'The four conditions of 2.5.2 (at least one)',
    head: ['Condition', 'Meaning', 'Applied to the favorite button'],
    rows: [
      [
        'No down-event',
        'The down-event is not used to execute any part of the function',
        'Pressing alone does not save',
      ],
      [
        'Abort or undo',
        'Completion is on the up-event, and there is a way to abort before completion or undo after it',
        'Releasing outside does not run it, and “Undo” exists afterward',
      ],
      [
        'Up reversal',
        'The up-event reverses the outcome of the preceding down-event',
        'A preview shown only while pressed and closed on release',
      ],
      [
        'Essential',
        'Completing on the down-event is essential',
        'A function emulating a key press, like an on-screen piano; not the case for favorites',
      ],
    ],
    click:
      'A browser’s click fires when you press and release on the same element. So running only on a native button’s click usually keeps the first two conditions together. The Understanding document also recommends using the platform’s generic activation and click events.',
    badLabel: 'Code to avoid: running on press, or running twice',
    goodLabel: 'Running in one click handler, with undo',
    calloutTitle: 'Adding a pointercancel listener is not conformance',
    callout:
      'pointercancel is the event by which the browser tells you it withdrew the pointer stream, for example when it turns into scrolling. What this criterion asks is not whether a listener exists but whether the down-event executes the function and whether the user can abort or undo.',
  },
};

export const CancelSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.cancel.id}>
      <DocH2 {...toc.cancel} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.click}</p>
      <CodeBlock label={c.badLabel} code={bad[locale]} tone="bad" />
      <CodeBlock label={c.goodLabel} code={good[locale]} tone="good" />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
