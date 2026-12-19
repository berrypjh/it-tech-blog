import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const code = {
  ko: `// React 19: ref도 props의 하나다. 전개한 rest에 실려 실제 button에 닿는다
const ActionButton = ({ type = 'button', ...rest }) => <button {...rest} type={type} />;

const saveButton = useRef(null);
<ActionButton ref={saveButton} type="submit" disabled={closed}>S17 저장</ActionButton>

// 화면에 반영된 뒤에 실제 노드를 읽는다
useEffect(() => {
  saveButton.current.type;     // "submit"
  saveButton.current.form;     // 이 버튼이 속한 form 요소
  saveButton.current.disabled; // 마감이면 true
}, [closed]);`,
  en: `// React 19: ref is one of the props. It rides in the spread rest to the real button
const ActionButton = ({ type = 'button', ...rest }) => <button {...rest} type={type} />;

const saveButton = useRef(null);
<ActionButton ref={saveButton} type="submit" disabled={closed}>Save S17</ActionButton>

// Read the real node after the screen has been updated
useEffect(() => {
  saveButton.current.type;     // "submit"
  saveButton.current.form;     // the form element this button belongs to
  saveButton.current.disabled; // true when closed
}, [closed]);`,
};

const content = {
  ko: {
    intro:
      'ref는 React가 만든 실제 노드를 가리키는 손잡이입니다. 이 존에 설치된 React는 19.2.5이고, React 19부터는 forwardRef 없이 ref를 props로 넘깁니다. 컴포넌트가 ref를 실제 button에 넘기지 않으면 쓰는 쪽은 그 버튼에 초점을 줄 수도, 상태를 읽을 수도 없습니다.',
    codeLabel: 'ref로 실제 button 읽기',
    owner:
      '폼 소유자는 버튼이 어느 폼에 속하는지입니다. form 안에 있으면 그 form이 소유자입니다. 제출 버튼은 소유자 폼을 제출하고, 입력 칸에서 Enter를 누르면 브라우저가 그 폼의 첫 제출 버튼을 대신 누릅니다. 그 버튼이 disabled이면 폼은 제출되지 않습니다.',
    caption: '입력 한 번과 일어나는 일 (HTML 표준과 이 예제의 버튼)',
    head: ['입력', 'type="button"', 'type="submit"', 'disabled'],
    rows: [
      ['클릭 또는 탭', 'onClick 한 번', '폼 제출 한 번', '아무 일도 없음'],
      ['버튼에서 Enter', 'onClick 한 번', '폼 제출 한 번', '초점을 받지 않아 누를 수 없음'],
      ['버튼에서 Space', 'onClick 한 번', '폼 제출 한 번', '초점을 받지 않아 누를 수 없음'],
      ['입력 칸에서 Enter', '관계없음', '첫 제출 버튼이 대신 눌림', '제출되지 않음'],
    ],
    calloutTitle: '확정은 검사를 지난 뒤에만',
    callout:
      '제출 이벤트가 왔다고 값이 맞는 것은 아닙니다. 이 예제는 좌석이 1 이상의 숫자일 때만 저장하고, 아니면 오류를 입력 칸에 연결하고 초점을 그 칸으로 옮깁니다. disabled 버튼은 초점을 받지 않으므로, 왜 누를 수 없는지는 가까운 글로 따로 알립니다.',
  },
  en: {
    intro:
      'A ref is a handle to the real node React created. The React installed in this zone is 19.2.5, and from React 19 you pass ref as a prop without forwardRef. If the component does not pass the ref on to the real button, the caller can neither focus that button nor read its state.',
    codeLabel: 'Reading the real button through a ref',
    owner:
      'The form owner is the form a button belongs to. Inside a form, that form is the owner. A submit button submits its owner, and pressing Enter in a field makes the browser press that form’s first submit button for you. If that button is disabled, the form is not submitted.',
    caption: 'One input and what happens (the HTML standard and this example’s buttons)',
    head: ['Input', 'type="button"', 'type="submit"', 'disabled'],
    rows: [
      ['Click or tap', 'onClick once', 'One form submission', 'Nothing happens'],
      [
        'Enter on the button',
        'onClick once',
        'One form submission',
        'Cannot be pressed; it takes no focus',
      ],
      [
        'Space on the button',
        'onClick once',
        'One form submission',
        'Cannot be pressed; it takes no focus',
      ],
      [
        'Enter in the field',
        'Not involved',
        'The first submit button is pressed for you',
        'Not submitted',
      ],
    ],
    calloutTitle: 'Confirm only after the check passes',
    callout:
      'A submit event does not mean the value is right. This example saves only when the seats are a number of 1 or more; otherwise it connects the error to the field and moves focus there. A disabled button takes no focus, so say why it cannot be pressed in nearby text.',
  },
};

export const FormSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.form.id}>
      <DocH2 {...toc.form} />
      <p>{c.intro}</p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <p>{c.owner}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
