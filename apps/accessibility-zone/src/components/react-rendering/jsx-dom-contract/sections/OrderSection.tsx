import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const bad = {
  ko: `// 1. 고정하려던 type이 뒤에 전개한 props에 덮인다
const ActionButton = (props) => <button type="button" {...props} />;
<ActionButton type={undefined}>좌석 1 늘리기</ActionButton> // type이 사라진다

// 2. 컴포넌트의 onClick이 사용자의 onClick을 지운다
const TrackedButton = (props) => <button {...props} onClick={track} />;
<TrackedButton onClick={addSeat}>좌석 1 늘리기</TrackedButton> // addSeat이 불리지 않는다

// 3. button 안의 button. HTML이 허용하지 않는 구조다
<button type="button">
  S17 <ActionButton>수정</ActionButton>
</button>`,
  en: `// 1. The type you meant to fix is overwritten by props spread after it
const ActionButton = (props) => <button type="button" {...props} />;
<ActionButton type={undefined}>Add 1 seat</ActionButton> // type is gone

// 2. The component's onClick erases the caller's onClick
const TrackedButton = (props) => <button {...props} onClick={track} />;
<TrackedButton onClick={addSeat}>Add 1 seat</TrackedButton> // addSeat is never called

// 3. A button inside a button: a structure HTML does not allow
<button type="button">
  S17 <ActionButton>Edit</ActionButton>
</button>`,
};

const good = {
  ko: `const ActionButton = ({ type = 'button', onClick, ...rest }) => (
  <button
    {...rest}                 // 받은 속성을 먼저 넘기고
    type={type}               // 고정할 값은 뒤에 적는다
    onClick={(event) => {
      onClick?.(event);       // 사용자의 핸들러를 먼저 부르고
      if (!event.defaultPrevented) track(); // 막지 않았을 때만 컴포넌트의 일을 한다
    }}
  />
);

// 겹치지 않게 나란히 둔다
<span>S17</span> <ActionButton>S17 수정</ActionButton>`,
  en: `const ActionButton = ({ type = 'button', onClick, ...rest }) => (
  <button
    {...rest}                 // pass on what was received first
    type={type}               // write the values you fix after it
    onClick={(event) => {
      onClick?.(event);       // call the caller's handler first
      if (!event.defaultPrevented) track(); // do the component's work only if not prevented
    }}
  />
);

// Put them side by side instead of nesting
<span>S17</span> <ActionButton>Edit S17</ActionButton>`,
};

const content = {
  ko: {
    intro:
      'props는 컴포넌트가 받는 값의 묶음입니다. {...props}로 한꺼번에 넘길 때는 순서가 결과를 정합니다. 같은 이름의 속성은 뒤에 적은 쪽이 이깁니다. 아래 세 가지는 화면에서는 멀쩡해 보이고, 누를 때만 드러나는 오류입니다.',
    badLabel: '누를 때만 드러나는 세 가지 오류 (실행하지 않는 예)',
    goodLabel: '순서를 정한 컴포넌트',
    caption: '전개 순서가 정하는 것',
    head: ['적는 순서', '이기는 쪽', '이럴 때 쓴다'],
    rows: [
      [
        'type="button" {...props}',
        '쓰는 쪽이 넘긴 값. undefined도 덮는다',
        '쓰는 쪽이 모든 것을 바꿀 수 있어야 할 때',
      ],
      ['{...props} type={type}', '컴포넌트가 정한 값', '기본값을 반드시 지켜야 할 때'],
      [
        '{...props} onClick={track}',
        '컴포넌트의 핸들러만 남음',
        '쓰지 않는다. 사용자의 핸들러가 사라진다',
      ],
      [
        '핸들러 안에서 둘을 차례로 부름',
        '둘 다 실행. 순서는 코드가 정함',
        '컴포넌트와 사용자가 같은 이벤트를 쓸 때',
      ],
    ],
    after:
      '핸들러를 합칠 때는 한 번 누를 때 각 함수가 한 번씩만 불리는지 확인합니다. 같은 일을 onClick과 onKeyDown 두 곳에 걸면 Enter 한 번에 두 번 실행됩니다. button은 Enter와 Space를 click으로 바꿔 주므로 onClick 하나면 됩니다.',
    calloutTitle: '겹친 button의 결과는 보장되지 않습니다',
    callout:
      'HTML 표준은 button 안에 다른 대화형 요소를 두지 못하게 합니다. 어느 쪽이 눌리는지, 초점이 어디에 서는지가 브라우저마다 다를 수 있으므로 구조를 나란히 풀어 씁니다.',
  },
  en: {
    intro:
      'Props are the bundle of values a component receives. When you pass them on at once with {...props}, the order decides the result: for the same attribute name, the one written later wins. The three cases below look fine on screen and only show up when pressed.',
    badLabel: 'Three errors that only show when pressed (not run)',
    goodLabel: 'A component with a decided order',
    caption: 'What the spread order decides',
    head: ['Order written', 'What wins', 'Use it when'],
    rows: [
      [
        'type="button" {...props}',
        'The value the caller passes; even undefined overwrites',
        'The caller must be able to change everything',
      ],
      ['{...props} type={type}', 'The value the component decides', 'A default must always hold'],
      [
        '{...props} onClick={track}',
        'Only the component’s handler remains',
        'Never; the caller’s handler disappears',
      ],
      [
        'Call both in turn inside one handler',
        'Both run; the code decides the order',
        'The component and the caller use the same event',
      ],
    ],
    after:
      'When you combine handlers, check that each function is called once per press. Hanging the same work on both onClick and onKeyDown runs it twice for one Enter. A button turns Enter and Space into a click, so one onClick is enough.',
    calloutTitle: 'The result of nested buttons is not guaranteed',
    callout:
      'The HTML standard does not allow another interactive element inside a button. Which one is pressed and where focus lands can differ between browsers, so unfold the structure side by side.',
  },
};

export const OrderSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.order.id}>
      <DocH2 {...toc.order} />
      <p>{c.intro}</p>
      <CodeBlock label={c.badLabel} code={bad[locale]} tone="bad" />
      <CodeBlock label={c.goodLabel} code={good[locale]} tone="good" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
