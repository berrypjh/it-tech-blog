import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '이 존의 포커스 링은 문서의 전역 :focus-visible 규칙 하나입니다. 문서의 선택자는 shadow 트리 안의 요소를 고르지 못하므로, 그 규칙이 안쪽 체크박스에 닿는다고 가정하지 않습니다. 이 글의 요소는 안쪽에 포커스 스타일을 쓰지 않고 브라우저의 기본 링을 그대로 둡니다. 전역 스타일은 바꾸지 않았습니다.',
    caption: '경계에서 따로 확인할 표현',
    head: ['대상', '안쪽에 전달되는 방식', '이 예제에서 직접 볼 것'],
    rows: [
      [
        '포커스 표시',
        '문서의 선택자 규칙은 닿지 않음. 안쪽은 브라우저 기본 링',
        '두 체크박스의 링이 모두 보이는지, 두 테마와 강제 색에서도 보이는지',
      ],
      [
        '글자 색 · 글꼴 · 글자 크기',
        '상속되는 속성은 host에서 물려받음',
        '테마 · 글꼴 · 글자 크기 설정을 바꿨을 때 안쪽 글자도 따라오는지',
      ],
      [
        '디자인 토큰',
        'CSS 사용자 지정 속성도 상속으로 전달됨. 안쪽 스타일이 읽어 써야 효과가 있음',
        '이 예제의 안쪽 스타일은 토큰을 직접 쓰지 않고 상속된 색만 씀',
      ],
      [
        '모션 축소',
        '이 존의 규칙은 문서의 선택자라 안쪽에 닿지 않음',
        '이 예제의 안쪽에는 애니메이션이 없음. 있는 컴포넌트라면 안쪽에서 따로 처리해야 함',
      ],
      [
        '긴 글자와 좁은 폭',
        '안쪽 배치는 안쪽 스타일이 정함',
        '영어 화면과 320 CSS px 폭에서 label이 줄바꿈되고 잘리지 않는지',
      ],
    ],
    cursorTitle: 'target이 바뀌는 것과 읽기 커서는 다른 이야기입니다',
    cursor:
      'shadow 트리 안에서 난 이벤트를 바깥에서 들으면 target이 host로 바뀌어 보입니다. 이는 스크립트가 보는 이벤트의 규칙입니다. 화면 낭독기의 읽기 커서가 어디에 있는지, 무엇을 읽는지는 이 값으로 알 수 없습니다. 초점도 마찬가지로 DOM의 값이고 발화가 아닙니다.',
    recordIntro:
      '경계에서 문제를 만나면 원인을 한 줄로 단정하지 말고 네 칸으로 적습니다. 아래는 칸을 채우는 방법을 보이는 가상의 사례입니다.',
    recordCaption: '진단 기록 예 (가상의 사례)',
    recordHead: ['칸', '기록'],
    record: [
      ['관찰', '가져온 알림 컴포넌트의 체크박스에 브라우저 검사 도구에서 이름이 없음'],
      ['원인 가설', '바깥 문서의 label for가 안쪽 입력을 가리킴. 서로 다른 트리라 닿지 않음'],
      ['담당', '이름을 받을 속성이나 슬롯은 컴포넌트 제작자, 그것을 쓰는 일은 통합하는 쪽'],
      ['우회', '컴포넌트가 제공하는 label 속성 사용. 없으면 네이티브 체크박스로 대체'],
      [
        '재검사 조건',
        '검사 도구에서 이름과 설명이 보이는지, Tab 정지가 한 번인지, 실제 보조기술 조합 하나에서 과업이 끝나는지',
      ],
    ],
  },
  en: {
    intro:
      'This zone’s focus ring is one global :focus-visible rule in the document. A document selector cannot select elements inside a shadow tree, so do not assume that rule reaches the inner checkbox. The element on this page writes no focus style inside and leaves the browser’s default ring as it is. The global styles were not changed.',
    caption: 'Presentation to check separately at the boundary',
    head: ['What', 'How it reaches the inside', 'What to look at in this example'],
    rows: [
      [
        'Focus indicator',
        'Document selector rules do not reach. The inside gets the browser default ring',
        'That both checkboxes show a ring, in both themes and in forced colors too',
      ],
      [
        'Text color, font, text size',
        'Inherited properties come from the host',
        'That the inner text follows when you change theme, font, and text size',
      ],
      [
        'Design tokens',
        'CSS custom properties are also passed by inheritance. They only take effect if the inner styles read them',
        'The inner styles in this example do not use tokens directly, only the inherited color',
      ],
      [
        'Reduced motion',
        'This zone’s rule is a document selector and does not reach the inside',
        'Nothing animates inside this example. A component that animates has to handle it inside',
      ],
      [
        'Long text and narrow width',
        'The inner layout is set by the inner styles',
        'That the label wraps and is not cut off on the English page and at 320 CSS px',
      ],
    ],
    cursorTitle: 'A changed target and the reading cursor are different stories',
    cursor:
      'When you listen from outside to an event that started inside a shadow tree, its target appears as the host. That is a rule about the event a script sees. It does not tell where a screen reader’s reading cursor is or what it reads. Focus is likewise a DOM value, not speech.',
    recordIntro:
      'When you hit a problem at a boundary, do not settle the cause in one line; write four cells. Below is a fictional case that shows how to fill them.',
    recordCaption: 'Sample diagnosis record (fictional case)',
    recordHead: ['Cell', 'Record'],
    record: [
      [
        'Observation',
        'The checkbox of an imported reminder component has no name in the browser inspector',
      ],
      [
        'Cause hypothesis',
        'A label for in the outer document points at the inner input. Different trees, so it does not reach',
      ],
      [
        'Owner',
        'The component maker for an attribute or slot that receives the name; the integrator for using it',
      ],
      [
        'Workaround',
        'Use the label attribute the component offers. If there is none, replace it with a native checkbox',
      ],
      [
        'Retest condition',
        'Name and description show in the inspector, there is one tab stop, and the task completes in one real assistive technology combination',
      ],
    ],
  },
};

export const StylesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.styles.id}>
      <DocH2 {...toc.styles} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="pitfall" title={c.cursorTitle}>
        {c.cursor}
      </Callout>
      <p>{c.recordIntro}</p>
      <DocTable caption={c.recordCaption} head={c.recordHead} rows={c.record} />
    </section>
  );
};
