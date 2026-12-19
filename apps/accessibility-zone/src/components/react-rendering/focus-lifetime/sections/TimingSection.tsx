import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const bad = {
  ko: `// 1. 그릴 때마다 초점을 가져온다. 다른 칸으로 간 사용자를 계속 끌어온다
useEffect(() => {
  field.current.focus();
});

// 2. 기다렸다가 초점을 준다. 얼마를 기다려야 하는지 아무도 모르고, 정리도 하지 않는다
setTimeout(() => field.current.focus(), 300);

// 3. 초점이 이상하면 key를 난수로 바꾼다. 요소를 매번 새로 만들어 값까지 잃는다
<MemoRow key={Math.random()} id={id} />`,
  en: `// 1. Take focus on every render: keeps pulling back a user who moved to another field
useEffect(() => {
  field.current.focus();
});

// 2. Wait, then focus: nobody knows how long to wait, and nothing is cleaned up
setTimeout(() => field.current.focus(), 300);

// 3. Change the key to a random number when focus looks odd: recreates the element and loses the value too
<MemoRow key={Math.random()} id={id} />`,
};

const good = {
  ko: `const pending = useRef(null); // 화면에 반영된 뒤에 할 초점 처리
const timer = useRef(undefined);

// 갱신 전에, 초점이 있던 입력과 선택 범위를 적어 둔다
const reverse = () => {
  const field = document.activeElement;
  pending.current = { field, start: field.selectionStart, end: field.selectionEnd };
  setOrder((order) => [...order].reverse());
};

// 화면에 반영된 뒤(Effect)에 실제 초점을 읽는다
useEffect(() => {
  const todo = pending.current;
  pending.current = null;
  if (!todo) return;
  // 노드가 문서에 있고, 초점이 아무 데도 없을 때만 되돌린다
  if (todo.field.isConnected && document.activeElement === document.body) {
    todo.field.focus();
    todo.field.setSelectionRange(todo.start, todo.end);
  }
}, [order]);

// 타이머는 다시 누를 때와 화면을 떠날 때 정리한다
const reverseLater = () => {
  clearTimeout(timer.current);
  timer.current = setTimeout(reverse, 1500);
};
useEffect(() => () => clearTimeout(timer.current), []);`,
  en: `const pending = useRef(null); // focus handling to do after the screen is updated
const timer = useRef(undefined);

// Before the update, note the focused field and its selection range
const reverse = () => {
  const field = document.activeElement;
  pending.current = { field, start: field.selectionStart, end: field.selectionEnd };
  setOrder((order) => [...order].reverse());
};

// After the screen is updated (Effect), read the real focus
useEffect(() => {
  const todo = pending.current;
  pending.current = null;
  if (!todo) return;
  // Return focus only when the node is in the document and focus is nowhere
  if (todo.field.isConnected && document.activeElement === document.body) {
    todo.field.focus();
    todo.field.setSelectionRange(todo.start, todo.end);
  }
}, [order]);

// Clean the timer up when pressed again and when leaving the screen
const reverseLater = () => {
  clearTimeout(timer.current);
  timer.current = setTimeout(reverse, 1500);
};
useEffect(() => () => clearTimeout(timer.current), []);`,
};

const content = {
  ko: {
    intro:
      'React가 바뀐 내용을 실제 문서에 반영하는 단계를 commit이라고 합니다. ref는 commit 때 실제 노드로 채워집니다. 그래서 그리는 도중에는 ref가 아직 이전 노드이거나 비어 있을 수 있고, 초점을 옮기는 일은 commit 뒤에 실행되는 Effect나 이벤트 핸들러에서 합니다. Effect는 화면과 바깥 세계를 맞추는 코드이고, 브라우저에서만 실행됩니다.',
    badLabel: '초점을 억지로 맞추는 세 가지 (실행하지 않는 예)',
    goodLabel: '놓친 초점만 되돌리고 타이머를 정리하기',
    caption: '무엇이 언제 실행되나',
    head: ['시점', '일어나는 일', '초점 코드에서 지킬 것'],
    rows: [
      ['그리는 중', '컴포넌트 함수가 JSX를 돌려줌', 'ref를 읽거나 초점을 옮기지 않는다'],
      ['commit', '실제 문서가 바뀌고 ref가 노드로 채워짐', 'React가 하는 일'],
      ['Effect', 'commit 뒤에 실행', '노드가 문서에 있는지, 초점이 지금 어디인지 확인하고 옮긴다'],
      [
        '정리 함수',
        '의존 값이 바뀌어 다시 실행되기 전과 화면에서 사라질 때',
        '타이머 · 구독 · 늦은 콜백을 끊는다',
      ],
    ],
    strict:
      'StrictMode를 켜면 React는 개발 중에만 Effect의 준비와 정리를 한 번 더 실행하고, ref 콜백도 한 번 더 부릅니다. 정리가 빠진 코드를 찾기 위한 것이고 운영 빌드에는 영향이 없습니다. 개발 중에 초점이 두 번 움직이거나 타이머가 둘 남는다면 StrictMode를 끄지 말고 정리 함수를 고칩니다.',
    calloutTitle: '늦은 콜백은 지금의 초점을 먼저 확인합니다',
    callout:
      '타이머나 응답이 돌아왔을 때 사용자는 이미 다른 입력으로 가 있을 수 있습니다. 늦게 도착한 코드가 focus()를 부르기 전에 초점이 정말 갈 곳을 잃었는지 확인하고, 사용자가 옮겨 간 곳이 있으면 그대로 둡니다.',
  },
  en: {
    intro:
      'The step where React applies changes to the real document is called the commit. A ref is filled with the real node at commit. So while rendering, a ref may still hold the previous node or be empty, and moving focus belongs in an Effect or an event handler, which run after the commit. An Effect is code that lines the screen up with the outside world, and it runs only in the browser.',
    badLabel: 'Three ways to force focus (not run)',
    goodLabel: 'Returning only dropped focus and cleaning up the timer',
    caption: 'What runs when',
    head: ['Moment', 'What happens', 'What focus code must keep to'],
    rows: [
      ['While rendering', 'The component function returns JSX', 'Do not read refs or move focus'],
      ['Commit', 'The real document changes and refs are filled with nodes', 'React’s job'],
      [
        'Effect',
        'Runs after the commit',
        'Check that the node is in the document and where focus is now, then move',
      ],
      [
        'Cleanup function',
        'Before re-running with changed dependencies, and when leaving the screen',
        'Cut off timers, subscriptions, and late callbacks',
      ],
    ],
    strict:
      'With StrictMode on, React runs an Effect’s setup and cleanup one extra time, and calls ref callbacks one extra time, in development only. It exists to find code with missing cleanup and does not affect the production build. If focus moves twice or two timers remain during development, fix the cleanup function rather than turning StrictMode off.',
    calloutTitle: 'A late callback checks the current focus first',
    callout:
      'By the time a timer or a response comes back, the user may already be in another field. Before late code calls focus(), check that focus has really lost its place, and if the user has moved somewhere, leave it there.',
  },
};

export const TimingSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.timing.id}>
      <DocH2 {...toc.timing} />
      <p>{c.intro}</p>
      <CodeBlock label={c.badLabel} code={bad[locale]} tone="bad" />
      <CodeBlock label={c.goodLabel} code={good[locale]} tone="good" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.strict}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
