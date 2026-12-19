import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const bad = {
  ko: `// 1. 그리는 중에 document를 읽는다. 서버에는 document가 없다
createPortal(<dialog>…</dialog>, document.body);

// 2. 아직 비어 있는 ref를 넘긴다. 첫 렌더에서 hostRef.current는 null이다
createPortal(<dialog>…</dialog>, hostRef.current);

// 3. 열 때마다 host를 새로 만든다. 창 안의 state와 입력이 매번 처음으로 돌아간다
const host = document.createElement('div');`,
  en: `// 1. Reading document while rendering. There is no document on the server
createPortal(<dialog>…</dialog>, document.body);

// 2. Passing a ref that is still empty. On the first render hostRef.current is null
createPortal(<dialog>…</dialog>, hostRef.current);

// 3. Making a new host on every open. State and input inside the window start over each time
const host = document.createElement('div');`,
};

const good = {
  ko: `// host는 state로 둔다. 화면에 붙은 뒤에 값이 생기고, 그때 다시 그려 Portal을 만든다
const [host, setHost] = useState(null);

return (
  <>
    <div onSubmit={countSubmit}>
      <ul>…</ul>
      {host && createPortal(<dialog ref={dialog}>…</dialog>, host)}
    </div>
    {/* 예제 안, 같은 문서, 같은 테마 범위에 둔 하나뿐인 host */}
    <div ref={setHost} data-portal-host />
  </>
);`,
  en: `// Keep the host as state. It gets a value after the screen is attached, then a re-render creates the portal
const [host, setHost] = useState(null);

return (
  <>
    <div onSubmit={countSubmit}>
      <ul>…</ul>
      {host && createPortal(<dialog ref={dialog}>…</dialog>, host)}
    </div>
    {/* The single host, placed inside the example, in the same document and theme scope */}
    <div ref={setHost} data-portal-host />
  </>
);`,
};

const content = {
  ko: {
    intro:
      'Portal이 들어갈 DOM 노드를 host라고 부르겠습니다. host는 Portal을 그리는 시점에 이미 문서에 있어야 하고, 창이 열려 있는 동안 바뀌지 않아야 합니다.',
    badLabel: 'host를 잘못 준비하는 세 가지 (실행하지 않는 예)',
    goodLabel: '화면에 붙은 뒤 준비되는 host',
    caption: 'host를 고를 때 확인할 것',
    head: ['조건', '이유'],
    rows: [
      ['같은 document 안', 'id 참조와 초점 이동이 문서를 넘지 못함'],
      ['테마 · 글자 크기 · 글꼴이 적용되는 범위 안', '스타일은 host의 조상에서 물려받음'],
      ['화면에 붙은 뒤에 준비', '서버에서 그린 첫 화면과 브라우저의 첫 화면이 같아야 함'],
      ['열려 있는 동안 같은 노드', 'host가 바뀌면 그 안의 요소가 새로 만들어져 입력과 초점을 잃음'],
      ['문서에서 뜻이 통하는 자리', '모달이 아닌 창은 host의 자리에서 Tab과 읽기 순서를 받음'],
    ],
    after:
      '서버에서 그린 첫 화면에는 창이 없습니다. host가 준비된 뒤에야 dialog가 문서에 생기므로, 그전에 누른 “수정”은 아무것도 열지 않습니다. 이 예제는 dialog가 문서에 있는지 확인한 뒤에만 showModal을 부릅니다.',
  },
  en: {
    intro:
      'Call the DOM node a portal goes into the host. The host must already be in the document when the portal is rendered, and must not change while the window is open.',
    badLabel: 'Three ways to prepare a host wrongly (not run)',
    goodLabel: 'A host that is ready after the screen is attached',
    caption: 'What to check when choosing a host',
    head: ['Condition', 'Why'],
    rows: [
      ['Inside the same document', 'id references and focus movement cannot cross documents'],
      [
        'Inside the scope where theme, text size, and font apply',
        'Styles are inherited from the host’s ancestors',
      ],
      [
        'Ready after the screen is attached',
        'The first screen from the server and the first in the browser must match',
      ],
      [
        'The same node while open',
        'If the host changes, the elements inside are recreated and lose input and focus',
      ],
      [
        'A place that makes sense in the document',
        'A non-modal window gets its Tab and reading order from the host’s place',
      ],
    ],
    after:
      'The first screen rendered on the server has no window. The dialog appears in the document only after the host is ready, so an “Edit” pressed before that opens nothing. This example calls showModal only after checking that the dialog is in the document.',
  },
};

export const HostSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.host.id}>
      <DocH2 {...toc.host} />
      <p>{c.intro}</p>
      <CodeBlock label={c.badLabel} code={bad[locale]} tone="bad" />
      <CodeBlock label={c.goodLabel} code={good[locale]} tone="good" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
    </section>
  );
};
