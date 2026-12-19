import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const code = `const open = () => {
  dialog.returnValue = '';
  dialog.showModal();
};

<dialog
  ref={ref}
  onCancel={() => { escaped.current = true; }}
  onClose={() => {
    // 닫는 길이 무엇이든 여기 한 번만 온다 · every way of closing arrives here once
    if (ref.current.returnValue === 'confirm') apply();
    setOpen(false);
  }}
>
  <form method="dialog">
    <button type="button" onClick={() => ref.current.close('cancel')}>…</button>
    <button value="confirm">…</button>
  </form>
</dialog>`;

const content = {
  ko: {
    intro:
      '모달에는 닫는 길이 여럿 있어야 합니다. 보이는 닫기 버튼과 취소, 키보드의 Escape, 그리고 일을 마치는 확인입니다. 어느 길로 닫혀도 브라우저는 close 이벤트를 한 번 보냅니다. 화면 상태는 이 이벤트 한 곳에서 맞춥니다. 버튼마다 상태를 따로 바꾸면 Escape로 닫혔을 때 화면과 DOM이 어긋납니다.',
    caption: '닫는 길과 그 뒤에 일어나는 일',
    head: ['닫는 길', '이벤트', '결과'],
    rows: [
      ['닫기 버튼 · 취소', 'close', '바뀌는 것 없음. 초점은 연 버튼으로'],
      ['Escape', 'cancel 뒤 close', '취소와 같음. 초점은 연 버튼으로'],
      ['확인', 'close', '결과를 한 번만 반영. 초점은 연 버튼으로'],
    ],
    label: '닫힘을 close 이벤트 한 곳에서 정리하는 코드',
    after:
      '배경을 막는 일과 초점을 창 안에 두는 일은 showModal()이 합니다. 그 위에 Tab을 가로채 창 안을 돌게 하는 코드를 겹치면, 브라우저 주소창으로 나가는 길까지 막거나 두 동작이 부딪칩니다. 배경에 inert를 직접 쓰거나 스크롤을 잠갔다면 닫힐 때 반드시 풀어야 하는데, 이 예제는 둘 다 쓰지 않으므로 풀 것도 없습니다.',
  },
  en: {
    intro:
      'A modal needs several ways to close: a visible close button and cancel, Escape on the keyboard, and the confirm that finishes the job. Whichever way it closes, the browser sends one close event. Screen state is brought in line in that one place. If each button changes state on its own, the screen and the DOM disagree after closing with Escape.',
    caption: 'Ways to close and what happens after',
    head: ['Way to close', 'Events', 'Result'],
    rows: [
      ['Close button, cancel', 'close', 'Nothing changes. Focus goes to the opening button'],
      ['Escape', 'cancel, then close', 'Same as cancel. Focus goes to the opening button'],
      ['Confirm', 'close', 'The result is applied once. Focus goes to the opening button'],
    ],
    label: 'Code that cleans up closing in the one close event',
    after:
      'Blocking the background and keeping focus in the window are done by showModal(). Layering code on top that intercepts Tab to cycle inside either blocks the way out to the browser’s address bar or makes the two behaviors collide. If inert were written on the background or scrolling locked by hand, it would have to be released on close; this example uses neither, so there is nothing to release.',
  },
};

export const ClosingSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.closing.id}>
      <DocH2 {...toc.closing} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.label} code={code} tone="good" />
      <p>{c.after}</p>
    </section>
  );
};
