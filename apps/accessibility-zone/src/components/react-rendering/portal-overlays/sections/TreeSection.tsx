import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const code = {
  ko: `// 목록 영역이 창을 그리지만, 실제 노드는 host 안에 생긴다
const SessionList = () => (
  <div onSubmit={countSubmit}>          {/* React 부모 */}
    <ul>…</ul>
    {host && createPortal(<dialog>…</dialog>, host)}
  </div>
);

// 문서에 남는 모습
<div>                                   <!-- 목록 영역 -->
  <ul>…</ul>
</div>
<div data-portal-host>                  <!-- DOM 부모 -->
  <dialog>…</dialog>
</div>`,
  en: `// The list area renders the window, but the real node appears inside the host
const SessionList = () => (
  <div onSubmit={countSubmit}>          {/* React parent */}
    <ul>…</ul>
    {host && createPortal(<dialog>…</dialog>, host)}
  </div>
);

// What stays in the document
<div>                                   <!-- list area -->
  <ul>…</ul>
</div>
<div data-portal-host>                  <!-- DOM parent -->
  <dialog>…</dialog>
</div>`,
};

const content = {
  ko: {
    intro:
      '과업은 가상의 회차 S17의 좌석을 창에서 고치고, 창을 닫은 뒤 하던 자리로 돌아오는 것입니다. createPortal(children, domNode)은 JSX를 다른 DOM 노드 안에 그립니다. React 문서의 표현으로는 Portal은 DOM 노드의 물리적인 자리만 바꾸고, 그 밖의 모든 면에서는 그것을 그린 컴포넌트의 자식처럼 동작합니다.',
    predict:
      '먼저 예상해 보세요. 창 안의 폼을 제출하면, 창을 DOM에서 포함하지 않는 목록 영역의 onSubmit은 불릴까요?',
    codeLabel: 'React 트리와 문서의 모습',
    answer:
      '불립니다. React의 이벤트는 React 트리를 따라 올라가기 때문입니다. 반대로 브라우저가 처리하는 것들은 실제 문서의 자리를 따릅니다. 두 가지를 따로 적어 두어야 합니다.',
    caption: 'Portal에서 무엇이 어느 쪽을 따르나',
    head: ['대상', '따르는 쪽', '확인할 것'],
    rows: [
      [
        'React 이벤트의 전파',
        'React 트리. 원래 부모의 핸들러가 불림',
        '부모의 핸들러가 같은 일을 또 하지 않는지',
      ],
      ['context와 state', 'React 트리', '창 안에서도 언어 · 테마 값을 읽는지'],
      ['DOM의 포함 관계', '문서. host의 자손', 'contains로 “창 안인가”를 판단하는 코드'],
      ['Tab 순서', '문서의 순서. host가 있는 자리', '모달이 아닌 창은 host의 자리에서 Tab을 받음'],
      [
        'id 참조',
        '문서 전체. 같은 문서 안이면 닿음',
        'aria-labelledby가 가리키는 요소가 문서에 있는지',
      ],
      [
        '스타일 상속',
        '문서. host의 조상에서 물려받음',
        '테마 · 글자 크기 · 글꼴이 host에도 적용되는지',
      ],
    ],
    calloutTitle: 'Portal을 썼다고 모달이 되지는 않습니다',
    callout:
      'Portal은 자리만 옮깁니다. 배경을 쓸 수 없게 하고, 초점을 창 안에 두고, Escape로 닫고, 닫힌 뒤 초점을 되돌리는 일은 따로 해야 합니다. React 문서도 Portal을 쓸 때 접근성을 지키도록 당부하며 모달 대화상자 패턴을 가리킵니다. 이 예제는 그 일을 브라우저의 dialog와 showModal에 맡깁니다.',
  },
  en: {
    intro:
      'The task is to edit the seats of the fictional session S17 in a window and come back to where you were after closing it. createPortal(children, domNode) renders JSX into another DOM node. In the words of the React documentation, a portal only changes the physical placement of the DOM node; in every other way it acts as a child of the component that renders it.',
    predict:
      'Predict first. If you submit the form inside the window, is onSubmit on the list area called, although the list area does not contain the window in the DOM?',
    codeLabel: 'The React tree and what the document looks like',
    answer:
      'It is called, because React events travel up the React tree. What the browser handles, on the other hand, follows the place in the real document. The two need to be written down separately.',
    caption: 'What follows which side in a portal',
    head: ['Subject', 'What it follows', 'What to check'],
    rows: [
      [
        'Propagation of React events',
        'The React tree; the original parent’s handler is called',
        'That the parent’s handler does not repeat the same work',
      ],
      [
        'Context and state',
        'The React tree',
        'That language and theme values are read inside the window too',
      ],
      [
        'DOM containment',
        'The document; a descendant of the host',
        'Code that decides “inside the window” with contains',
      ],
      [
        'Tab order',
        'Document order; where the host sits',
        'A non-modal window receives Tab at the host’s place',
      ],
      [
        'id references',
        'The whole document; reachable within the same document',
        'That the element aria-labelledby points to is in the document',
      ],
      [
        'Style inheritance',
        'The document; inherited from the host’s ancestors',
        'That theme, text size, and font also apply at the host',
      ],
    ],
    calloutTitle: 'Using a portal does not make a modal',
    callout:
      'A portal only moves the place. Making the background unusable, keeping focus in the window, closing with Escape, and returning focus after closing all have to be done separately. The React documentation also asks you to keep the app accessible when using portals and points to the modal dialog pattern. This example leaves that work to the browser’s dialog and showModal.',
  },
};

export const TreeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.tree.id}>
      <DocH2 {...toc.tree} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <CodeBlock label={c.codeLabel} code={code[locale]} />
      <p>{c.answer}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
