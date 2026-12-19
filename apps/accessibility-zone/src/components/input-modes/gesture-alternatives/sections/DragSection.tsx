import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const code = {
  ko: `let session = null; // { id, pointerId, over } — 끄는 동안의 임시 상태

grip.addEventListener('pointerdown', (event) => {
  grip.setPointerCapture(event.pointerId);
  session = { id, pointerId: event.pointerId, over: order.indexOf(id) };
});

grip.addEventListener('pointermove', (event) => {
  if (session?.pointerId !== event.pointerId) return;
  // 캡처 중에는 event.target이 손잡이다. 놓일 자리는 좌표로 찾는다
  session.over = indexAt(event.clientX, event.clientY); // 목록 밖이면 null
});

grip.addEventListener('pointerup', (event) => {
  if (session?.pointerId !== event.pointerId) return;
  const { id, over } = session;
  session = null; // 먼저 끝낸다. 뒤따르는 캡처 해제가 확정을 취소하지 못한다
  if (over !== null) order = moveItem(order, order.indexOf(id), over);
});

// 브라우저가 포인터를 거두거나 캡처를 잃으면, 순서를 바꾸지 않고 끝낸다
const cancel = (event) => {
  if (session?.pointerId === event.pointerId) session = null;
};
grip.addEventListener('pointercancel', cancel);
grip.addEventListener('lostpointercapture', cancel);`,
  en: `let session = null; // { id, pointerId, over } — temporary state while dragging

grip.addEventListener('pointerdown', (event) => {
  grip.setPointerCapture(event.pointerId);
  session = { id, pointerId: event.pointerId, over: order.indexOf(id) };
});

grip.addEventListener('pointermove', (event) => {
  if (session?.pointerId !== event.pointerId) return;
  // While captured, event.target is the handle; find the drop place by coordinates
  session.over = indexAt(event.clientX, event.clientY); // null when outside the list
});

grip.addEventListener('pointerup', (event) => {
  if (session?.pointerId !== event.pointerId) return;
  const { id, over } = session;
  session = null; // End first, so the capture release that follows cannot cancel the confirmation
  if (over !== null) order = moveItem(order, order.indexOf(id), over);
});

// When the browser takes the pointer away or capture is lost, end without changing the order
const cancel = (event) => {
  if (session?.pointerId === event.pointerId) session = null;
};
grip.addEventListener('pointercancel', cancel);
grip.addEventListener('lostpointercapture', cancel);`,
};

const content = {
  ko: {
    intro:
      '끌기를 안전하게 만드는 핵심은 상태 둘을 나누는 것입니다. 확정된 순서는 유효한 자리에 놓았을 때 한 번만 바뀌고, 끄는 동안에는 임시 위치만 바뀝니다. 끌기가 어떻게 끝나든 임시 위치를 버리면 원래 순서가 남습니다.',
    codeLabel: '임시 위치와 확정을 나눈 끌기',
    caption: '끌기가 끝나는 방식과 순서',
    head: ['끝난 방식', '순서', '이유'],
    rows: [
      ['목록 안의 다른 자리에서 뗌', '한 번 바뀜', '유효한 놓기만 확정'],
      ['제자리에서 뗌', '그대로', '옮길 자리가 같음'],
      ['목록 밖에서 뗌', '그대로', '놓을 자리가 없음'],
      ['끄는 중 Escape', '그대로', '사용자가 중지함'],
      ['pointercancel 또는 진행 중의 캡처 손실', '그대로', '브라우저가 포인터를 거둠'],
      ['끝난 뒤의 늦은 pointerup이나 캡처 해제', '그대로', '세션이 이미 끝나 무시함'],
    ],
    calloutTitle: '화면 전체의 스크롤과 확대를 막지 않습니다',
    callout:
      '터치로 끌려면 브라우저가 그 동작을 스크롤로 가져가지 않아야 하므로 touch-action: none이 필요합니다. 이것을 목록이나 페이지 전체가 아니라 손잡이에만 겁니다. 손잡이는 작지 않게 만들고, 같은 일을 하는 버튼을 바로 옆에 둡니다.',
  },
  en: {
    intro:
      'The key to a safe drag is splitting two states. The confirmed order changes once, when dropped on a valid place, and only the temporary position changes while dragging. However the drag ends, discarding the temporary position leaves the original order.',
    codeLabel: 'A drag with the temporary position apart from confirming',
    caption: 'How a drag ends, and the order',
    head: ['How it ended', 'Order', 'Why'],
    rows: [
      [
        'Released on another place inside the list',
        'Changes once',
        'Only a valid drop is confirmed',
      ],
      ['Released in place', 'Unchanged', 'The destination is the same'],
      ['Released outside the list', 'Unchanged', 'There is no place to drop'],
      ['Escape while dragging', 'Unchanged', 'The user aborted'],
      ['pointercancel, or losing capture midway', 'Unchanged', 'The browser took the pointer away'],
      [
        'A late pointerup or capture release after the end',
        'Unchanged',
        'The session is already over and ignores it',
      ],
    ],
    calloutTitle: 'Do not block scrolling and zooming for the whole screen',
    callout:
      'Dragging by touch needs the browser not to take the movement as scrolling, hence touch-action: none. Put it on the handle only, not on the list or the page. Make the handle not small, and put a button that does the same right beside it.',
  },
};

export const DragSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.drag.id}>
      <DocH2 {...toc.drag} />
      <p>{c.intro}</p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
