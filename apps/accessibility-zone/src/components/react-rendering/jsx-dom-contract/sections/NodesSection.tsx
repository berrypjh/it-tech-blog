import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const before = {
  ko: `<!-- 원래 HTML: 눈에 보이는 그대로가 계약이다 -->
<form aria-label="S17 좌석 수정">
  <label for="seats">S17 좌석</label>
  <input id="seats" inputmode="numeric" />
  <button type="button">좌석 1 늘리기</button>
  <button type="submit">S17 저장</button>
</form>`,
  en: `<!-- The original HTML: what you see is the contract -->
<form aria-label="Edit S17 seats">
  <label for="seats">S17 seats</label>
  <input id="seats" inputmode="numeric" />
  <button type="button">Add 1 seat</button>
  <button type="submit">Save S17</button>
</form>`,
};

const after = {
  ko: `// 컴포넌트는 함수다. 받은 값(props)으로 JSX를 돌려준다
const ActionButton = ({ type = 'button', ...rest }) => (
  <button {...rest} type={type} />
);

// 쓰는 쪽: 문서에 남는 것은 ActionButton이 아니라 button 두 개다
<ActionButton onClick={addSeat}>좌석 1 늘리기</ActionButton>
<ActionButton type="submit" aria-describedby="save-note">S17 저장</ActionButton>`,
  en: `// A component is a function: it returns JSX from the values (props) it receives
const ActionButton = ({ type = 'button', ...rest }) => (
  <button {...rest} type={type} />
);

// The caller: what stays in the document is two buttons, not ActionButton
<ActionButton onClick={addSeat}>Add 1 seat</ActionButton>
<ActionButton type="submit" aria-describedby="save-note">Save S17</ActionButton>`,
};

const content = {
  ko: {
    intro:
      '과업은 하나입니다. 가상의 회차 S17의 좌석을 고치는 폼에서 버튼 두 개를 재사용 컴포넌트로 옮기고, 옮긴 뒤에도 같은 버튼인지 확인합니다. 폼 안에서 버튼이 하는 일은 ',
    introEnd: '에서 다뤘습니다. 여기서는 그 버튼이 JSX를 거쳐도 그대로인지를 봅니다.',
    predict:
      '먼저 예상해 보세요. 아래 컴포넌트에서 type의 기본값 한 줄을 지우면, “좌석 1 늘리기”를 눌렀을 때 무슨 일이 생길까요?',
    beforeLabel: '옮기기 전: HTML',
    afterLabel: '옮긴 뒤: 컴포넌트와 쓰는 쪽',
    answer:
      '폼이 제출됩니다. HTML 표준에서 type을 적지 않은 button의 기본값은 Auto 상태이고, 폼 안의 평범한 button은 이때 폼을 제출합니다. 컴포넌트 이름이 “ActionButton”이라는 사실은 문서에 남지 않습니다.',
    caption: 'JSX에 적은 것과 문서에 남는 것',
    head: ['JSX에 적은 것', '문서에 실제로 남는 것', '확인하는 곳'],
    rows: [
      ['<ActionButton>', '노드 없음. 안에서 돌려준 <button>만 남음', '요소 탭의 태그 이름'],
      ['type을 적지 않음', '컴포넌트가 준 기본값. 없으면 폼 안에서 제출 버튼', 'button의 type 값'],
      [
        '여는 태그와 닫는 태그 사이의 글자',
        'button의 글자. 접근 가능한 이름의 재료',
        '보이는 글자와 이름',
      ],
      ['aria-describedby, id', '실제 button에 넘겼을 때만 속성이 됨', '속성과 가리키는 요소'],
      ['disabled', 'button의 disabled 속성', '초점 · 클릭 · 제출이 막히는지'],
      ['className, htmlFor', 'class, for 속성', '요소 탭의 속성 이름'],
      ['onClick', '속성으로 남지 않음. React가 이벤트를 받아 함수를 부름', '눌렀을 때의 결과'],
    ],
    calloutTitle: '컴포넌트 이름은 계약이 아닙니다',
    callout:
      '“Button”이라는 이름의 컴포넌트가 div를 돌려줄 수도, type이 없는 button을 돌려줄 수도 있습니다. 확인할 대상은 언제나 문서에 남은 요소와 속성입니다.',
  },
  en: {
    intro:
      'There is one task. In a form that edits the seats of the fictional session S17, move two buttons into a reusable component and check that they are still the same buttons afterward. What a button does inside a form was covered in ',
    introEnd: '. Here you check that the button stays the same after passing through JSX.',
    predict:
      'Predict first. If you delete the line that gives type a default in the component below, what happens when “Add 1 seat” is pressed?',
    beforeLabel: 'Before: HTML',
    afterLabel: 'After: the component and its caller',
    answer:
      'The form is submitted. In the HTML standard a button with no type defaults to the Auto state, and an ordinary button inside a form submits the form in that state. The fact that the component is called “ActionButton” never reaches the document.',
    caption: 'What you write in JSX and what stays in the document',
    head: ['Written in JSX', 'What actually stays in the document', 'Where to check'],
    rows: [
      [
        '<ActionButton>',
        'No node; only the <button> it returns stays',
        'The tag name in the Elements panel',
      ],
      [
        'No type written',
        'The default the component gives; without one, a submit button inside a form',
        'The button’s type value',
      ],
      [
        'Text between the opening and closing tags',
        'The button’s text; the material for its accessible name',
        'Visible text and name',
      ],
      [
        'aria-describedby, id',
        'Attributes only when passed on to the real button',
        'The attribute and the element it points to',
      ],
      [
        'disabled',
        'The disabled attribute of the button',
        'Whether focus, click, and submit are blocked',
      ],
      [
        'className, htmlFor',
        'The class and for attributes',
        'Attribute names in the Elements panel',
      ],
      [
        'onClick',
        'Not left as an attribute; React receives the event and calls the function',
        'The result of pressing',
      ],
    ],
    calloutTitle: 'A component name is not a contract',
    callout:
      'A component named “Button” may return a div, or a button without a type. What you check is always the element and attributes left in the document.',
  },
};

export const NodesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.nodes.id}>
      <DocH2 {...toc.nodes} />
      <p>
        {c.intro}
        <PageLink locale={locale} id="basic-forms" />
        {c.introEnd}
      </p>
      <CodeBlock label={c.beforeLabel} code={before[locale]} />
      <p>{c.predict}</p>
      <CodeBlock label={c.afterLabel} code={after[locale]} tone="good" />
      <p>{c.answer}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
