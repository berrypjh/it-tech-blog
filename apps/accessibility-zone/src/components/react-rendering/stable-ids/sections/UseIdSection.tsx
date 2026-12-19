import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const good = {
  ko: `// 훅은 컴포넌트 맨 위에서 부른다. 인스턴스마다 다른 id가 나온다
const SeatEditor = ({ session }) => {
  const id = useId();
  return (
    <li>
      <label htmlFor={\`\${id}-seats\`}>{session} 좌석</label>
      <input id={\`\${id}-seats\`} aria-describedby={\`\${id}-hint\`} />
      <p id={\`\${id}-hint\`}>1 이상의 숫자로 적습니다.</p>
    </li>
  );
};

// key는 형제 사이에서 인스턴스를 구별한다. 같은 회차의 편집기가 둘이면 key도 둘이다
const editors = [
  { key: 'S17', session: 'S17' },
  { key: 'S18', session: 'S18' },
  { key: 'S17-2', session: 'S17' },
];
<ul>{editors.map((editor) => <SeatEditor key={editor.key} session={editor.session} />)}</ul>`,
  en: `// Call the Hook at the top of the component. Each instance gets a different id
const SeatEditor = ({ session }) => {
  const id = useId();
  return (
    <li>
      <label htmlFor={\`\${id}-seats\`}>{session} seats</label>
      <input id={\`\${id}-seats\`} aria-describedby={\`\${id}-hint\`} />
      <p id={\`\${id}-hint\`}>Write a number of 1 or more.</p>
    </li>
  );
};

// key tells instances apart among siblings. Two editors of one session need two keys
const editors = [
  { key: 'S17', session: 'S17' },
  { key: 'S18', session: 'S18' },
  { key: 'S17-2', session: 'S17' },
];
<ul>{editors.map((editor) => <SeatEditor key={editor.key} session={editor.session} />)}</ul>`,
};

const bad = {
  ko: `// 1. 훅을 map 안에서 부른다. 훅은 반복문과 조건문 안에서 부를 수 없다
editors.map((editor) => {
  const id = useId();
  return <input key={editor.key} id={id} />;
});

// 2. useId로 key를 만든다. key는 데이터에서 나와야 한다
<SeatEditor key={useId()} session="S17" />

// 3. 그릴 때마다 바뀌는 값. 서버와 브라우저의 결과가 달라지고 관계가 매번 새로 생긴다
<input id={\`seats-\${Math.random()}\`} />`,
  en: `// 1. Calling a Hook inside map. Hooks cannot be called inside loops or conditions
editors.map((editor) => {
  const id = useId();
  return <input key={editor.key} id={id} />;
});

// 2. Making a key with useId. A key must come from the data
<SeatEditor key={useId()} session="S17" />

// 3. A value that changes on every render: server and browser differ, and relationships are rebuilt each time
<input id={\`seats-\${Math.random()}\`} />`,
};

const content = {
  ko: {
    intro:
      'useId는 컴포넌트 인스턴스마다 고유한 글자를 돌려주는 React 훅입니다. 그 글자를 앞머리로 써서 입력 · 안내 · 오류의 id를 만들면, 컴포넌트를 몇 번 그려도 서로 겹치지 않습니다. 반복되는 편집기를 자식 컴포넌트로 빼고 그 맨 위에서 useId를 부릅니다.',
    goodLabel: '자식 컴포넌트의 맨 위에서 useId 부르기',
    badLabel: 'useId를 잘못 쓰는 세 가지 (실행하지 않는 예)',
    caption: 'key와 useId가 맡는 일',
    head: ['', 'key', 'useId'],
    rows: [
      ['누가 읽나', 'React. 문서에 남지 않음', '브라우저와 보조기술. id 속성으로 남음'],
      ['무엇을 구별하나', '형제 사이의 인스턴스', '문서 전체에서의 요소'],
      ['어디서 오나', '데이터의 안정된 식별자', 'React가 인스턴스마다 만들어 줌'],
      ['순서를 바꾸면', '같은 key의 상태가 따라감', '인스턴스가 유지되는 동안 같은 값'],
      ['쓰면 안 되는 곳', '배열 순번, 난수', '목록의 key, 캐시 키'],
    ],
    server:
      '서버에서 먼저 그린 화면을 브라우저가 이어받을 때는 두 쪽의 컴포넌트 트리가 같아야 useId의 값도 같습니다. 트리가 다르면 라벨이 가리키는 id와 입력의 id가 어긋날 수 있습니다. useId는 그 일치 위에서 id를 만들어 줄 뿐이고, 트리를 같게 만드는 것은 따로 지켜야 할 조건입니다.',
    calloutTitle: 'id의 글자 모양에 기대지 않습니다',
    callout:
      'useId가 돌려주는 글자의 모양은 React 버전에 따라 달라질 수 있습니다. 테스트와 스타일은 그 글자를 적어 두지 말고, 라벨이 가리키는 입력과 참조가 닿는 요소가 있는지로 확인합니다.',
  },
  en: {
    intro:
      'useId is a React Hook that returns a unique string for each component instance. Use that string as a prefix for the field, hint, and error ids, and they never collide however many times the component is rendered. Move the repeated editor into a child component and call useId at its top.',
    goodLabel: 'Calling useId at the top of the child component',
    badLabel: 'Three ways to misuse useId (not run)',
    caption: 'What key and useId each do',
    head: ['', 'key', 'useId'],
    rows: [
      [
        'Who reads it',
        'React; it never reaches the document',
        'Browsers and assistive technology; it stays as the id attribute',
      ],
      ['What it tells apart', 'Instances among siblings', 'Elements across the whole document'],
      [
        'Where it comes from',
        'A stable identifier in the data',
        'React makes one for each instance',
      ],
      [
        'When the order changes',
        'State follows the same key',
        'The same value while the instance lives',
      ],
      ['Where not to use it', 'Array index, random number', 'List keys, cache keys'],
    ],
    server:
      'When the browser takes over a screen first rendered on the server, the component trees on both sides must be the same for the useId values to match. If the trees differ, the id a label points to and the id of the field can drift apart. useId only derives ids on top of that match; keeping the trees the same is a separate condition to hold.',
    calloutTitle: 'Do not rely on what the id string looks like',
    callout:
      'The shape of the string useId returns can change between React versions. Tests and styles should not write that string down; check instead which field a label points to and that every reference reaches an element.',
  },
};

export const UseIdSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.useId.id}>
      <DocH2 {...toc.useId} />
      <p>{c.intro}</p>
      <CodeBlock label={c.goodLabel} code={good[locale]} tone="good" />
      <CodeBlock label={c.badLabel} code={bad[locale]} tone="bad" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.server}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
